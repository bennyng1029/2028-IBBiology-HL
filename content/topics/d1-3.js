/* D1.3 Mutation and gene editing — IB Biology (first assessment 2025). Original explanations; see docs/syllabus-d.md for the guide statements. */
(function () {
  var L = function (en, ja, zh) { return { en: en, ja: ja, zh: zh }; };

  function mutationTypesSvg(lang) {
    var mId = "d13-mut-arr-" + lang;
    var T = {
      aria: {
        en: "Diagram comparing wild-type mRNA and polypeptide against silent, missense, nonsense base substitutions and a 1-base insertion frameshift mutation.",
        ja: "野生型 mRNA とポリペプチド配列を、同義（サイレント）・ミスセンス・ナンセンス塩基置換および1塩基挿入によるフレームシフト突然変異と比較した図。",
        zh: "比較野生型 mRNA 及多肽序列與靜默突變、錯義突變、無義鹼基置換及 1 個鹼基插入移碼突變的示意圖。"
      },
      wt: { en: "Wild type", ja: "野生型", zh: "野生型" },
      sil: { en: "Silent (U→C)", ja: "同義 (U→C)", zh: "靜默突變 (U→C)" },
      mis: { en: "Missense (U→C)", ja: "ミスセンス (U→C)", zh: "錯義突變 (U→C)" },
      non: { en: "Nonsense (A→U)", ja: "ナンセンス (A→U)", zh: "無義突變 (A→U)" },
      ins: { en: "Frameshift (+A)", ja: "フレームシフト (+A)", zh: "移碼突變 (+A)" },
      unchanged: { en: "Unchanged protein", ja: "アミノ酸配列不変", zh: "蛋白質序列不變" },
      oneAa: { en: "1 amino acid altered", ja: "アミノ酸1個変化", zh: "1 個氨基酸改變" },
      trunc: { en: "Early STOP (truncated)", ja: "早期終止 (短縮)", zh: "提早終止 (截短)" },
      shift: { en: "All downstream codons shifted", ja: "下流の読み枠がすべてずれる", zh: "下游閱讀框全移" },
      cap: {
        en: "Molecular consequences of gene mutations on an mRNA reading frame: silent substitutions preserve the amino acid due to genetic code degeneracy; missense substitutions swap one amino acid; nonsense substitutions create a premature stop codon; non-3n insertions/deletions shift every downstream codon (frameshift).",
        ja: "遺伝子突然変異が mRNA の読み枠に与える影響：同義置換は縮重によりアミノ酸を変えず、ミスセンスは1アミノ酸を置換し、ナンセンスは早期終止コドンを生じ、3の倍数以外の挿入・欠失は下流の全コドンをずらす（フレームシフト）。",
        zh: "基因突變對 mRNA 閱讀框的分子影響：靜默置換因遺傳密碼簡併性而保留原本氨基酸；錯義置換更換一個氨基酸；無義置換產生提早終止密碼子；非 3 倍數的插入或缺失會改變下游所有密碼子（移碼突變）。"
      }
    };
    var l = function (k) { return T[k][lang] || T[k].en; };
    return '<figure><svg viewBox="0 0 540 245" width="100%" role="img" aria-label="' + l("aria") + '" style="max-width:600px">' +
      '<defs><marker id="' + mId + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ink-2)"/></marker></defs>' +
      /* Row backgrounds */
      '<rect x="10" y="12" width="520" height="36" rx="4" fill="var(--surface-2)" stroke="var(--line)" stroke-width="1"/>' +
      '<rect x="10" y="56" width="520" height="36" rx="4" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1"/>' +
      '<rect x="10" y="100" width="520" height="36" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1"/>' +
      '<rect x="10" y="144" width="520" height="36" rx="4" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1"/>' +
      '<rect x="10" y="188" width="520" height="36" rx="4" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1.5"/>' +
      /* Row titles */
      '<g font-size="10.5" font-weight="bold" fill="var(--ink)">' +
      '<text x="20" y="34">' + l("wt") + '</text>' +
      '<text x="20" y="78" fill="var(--good)">' + l("sil") + '</text>' +
      '<text x="20" y="122" fill="var(--warn)">' + l("mis") + '</text>' +
      '<text x="20" y="166" fill="var(--bad)">' + l("non") + '</text>' +
      '<text x="20" y="210" fill="var(--bad)">' + l("ins") + '</text>' +
      '</g>' +
      /* mRNA codons column (monospace) */
      '<g font-size="10" font-family="var(--font-mono)" font-weight="bold" fill="var(--ink)">' +
      '<text x="132" y="28">AUG GCU UUU GGU AAG UGA</text>' +
      '<text x="132" y="72">AUG GCU UU<tspan fill="var(--good)" text-decoration="underline">C</tspan> GGU AAG UGA</text>' +
      '<text x="132" y="116">AUG GCU U<tspan fill="var(--warn)" text-decoration="underline">C</tspan>U GGU AAG UGA</text>' +
      '<text x="132" y="160">AUG GCU UUU GGU <tspan fill="var(--bad)" text-decoration="underline">U</tspan>AG UGA</text>' +
      '<text x="132" y="204">AUG GCU <tspan fill="var(--bad)" text-decoration="underline">A</tspan>UU UGG UAA GUG</text>' +
      '</g>' +
      /* Translated peptides */
      '<g font-size="9.5" fill="var(--ink-2)" font-weight="bold">' +
      '<text x="132" y="42">Met – Ala – Phe – Gly – Lys – [STOP]</text>' +
      '<text x="132" y="86">Met – Ala – Phe – Gly – Lys – [STOP]</text>' +
      '<text x="132" y="130">Met – Ala – <tspan fill="var(--warn)">Ser</tspan> – Gly – Lys – [STOP]</text>' +
      '<text x="132" y="174">Met – Ala – Phe – Gly – <tspan fill="var(--bad)">[STOP]</tspan></text>' +
      '<text x="132" y="218">Met – Ala – <tspan fill="var(--bad)">Ile – Trp – [STOP]</tspan></text>' +
      '</g>' +
      /* Outcome labels on right */
      '<g font-size="9.5" font-weight="bold" text-anchor="end">' +
      '<text x="520" y="78" fill="var(--good)">' + l("unchanged") + '</text>' +
      '<text x="520" y="122" fill="var(--warn)">' + l("oneAa") + '</text>' +
      '<text x="520" y="166" fill="var(--bad)">' + l("trunc") + '</text>' +
      '<text x="520" y="210" fill="var(--bad)">' + l("shift") + '</text>' +
      '</g>' +
      '</svg><figcaption>' + l("cap") + '</figcaption></figure>';
  }

  function crisprSvgClean(lang) {
    var mId = "d13-cr-arr-" + lang;
    var T = {
      aria: {
        en: "CRISPR-Cas9 gene editing complex: synthetic ~20-nt guide RNA directs the Cas9 endonuclease to a complementary target DNA sequence to make a double-strand break, leading to gene knockout or precise template-guided editing.",
        ja: "CRISPR–Cas9 遺伝子編集複合体の図。約20塩基の合成ガイド RNA が標的 DNA 配列と相補的に結合して Cas9 エンドヌクレアーゼを誘導し、二本鎖切断を起こして遺伝子ノックアウトまたは修復鋳型による配列編集を行う。",
        zh: "CRISPR–Cas9 基因編輯複合體示意圖：約 20 個核苷酸的合成引導 RNA 引導 Cas9 內切核酸酶識別互補目標 DNA 序列並進行雙鏈切割，從而實現基因敲除或依模板精準編輯。"
      },
      cas9: { en: "Cas9 endonuclease", ja: "Cas9 エンドヌクレアーゼ", zh: "Cas9 內切核酸酶" },
      grna: { en: "Synthetic guide RNA (~20 nt)", ja: "合成ガイド RNA (約20 nt)", zh: "合成引導 RNA (約 20 nt)" },
      target: { en: "Target DNA locus", ja: "標的 DNA 配列", zh: "目標 DNA 位點" },
      dsb: { en: "Double-strand break", ja: "二本鎖切断 (DSB)", zh: "雙鏈斷裂 (DSB)" },
      out1a: { en: "No template → small indels", ja: "鋳型なし修復 → 挿入・欠失", zh: "無模板修復 → 插入或缺失" },
      out1b: { en: "disrupt gene (Knockout)", ja: "遺伝子破壊 (ノックアウト)", zh: "令基因失活 (基因敲除)" },
      out2a: { en: "With repair template →", ja: "供与鋳型あり修復 →", zh: "加入修復模板 →" },
      out2b: { en: "precise sequence edit", ja: "標的配列の精密編集", zh: "精準修改目標序列" },
      cap: {
        en: "CRISPR–Cas9 editing: complementary base pairing between the ~20-nucleotide guide RNA and the target genomic DNA positions Cas9 to cleave both DNA strands. Cellular repair then either knocks out the gene or incorporates a supplied edit.",
        ja: "CRISPR–Cas9 編集：約 20 nt のガイド RNA と標的ゲノム DNA との相補的塩基対合によって Cas9 が位置決めされ、両方の DNA 鎖を切断する。その後の細胞内修復によって遺伝子ノックアウトや精密編集が行われる。",
        zh: "CRISPR–Cas9 編輯機制：約 20 個核苷酸的引導 RNA 與目標基因組 DNA 互補配對並定位 Cas9，切割兩條 DNA 鏈形成雙鏈斷裂，再透過細胞修復達成基因敲除或精準編輯。"
      }
    };
    var l = function (k) { return T[k][lang] || T[k].en; };
    return '<figure><svg viewBox="0 0 540 215" width="100%" role="img" aria-label="' + l("aria") + '" style="max-width:600px">' +
      '<defs><marker id="' + mId + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ink-2)"/></marker></defs>' +
      '<rect x="95" y="14" width="235" height="142" rx="40" fill="var(--ahl-soft)" stroke="var(--ahl)" stroke-width="2"/>' +
      '<text x="212" y="34" font-size="11.5" font-weight="bold" text-anchor="middle" fill="var(--ahl)">' + l("cas9") + '</text>' +
      '<path d="M 16 70 L 118 70 C 138 70 146 52 166 52 L 262 52 C 280 52 288 70 308 70 L 355 70" fill="none" stroke="var(--ink)" stroke-width="3.2"/>' +
      '<path d="M 16 114 L 118 114 C 138 114 146 128 166 128 L 262 128 C 280 128 288 114 308 114 L 355 114" fill="none" stroke="var(--ink)" stroke-width="3.2"/>' +
      '<text x="64" y="60" font-size="9.5" font-weight="bold" text-anchor="middle" fill="var(--ink)">' + l("target") + '</text>' +
      '<path d="M 164 102 L 264 102 C 282 102 288 80 312 80" fill="none" stroke="var(--theme-d)" stroke-width="3.2" stroke-linecap="round"/>' +
      '<text x="212" y="92" font-size="9.5" font-weight="bold" text-anchor="middle" fill="var(--theme-d)">' + l("grna") + '</text>' +
      '<g stroke="var(--theme-d)" stroke-width="1.4" stroke-dasharray="2 2">' +
      '<line x1="174" y1="105" x2="174" y2="125"/><line x1="190" y1="105" x2="190" y2="125"/>' +
      '<line x1="206" y1="105" x2="206" y2="125"/><line x1="222" y1="105" x2="222" y2="125"/>' +
      '<line x1="238" y1="105" x2="238" y2="125"/><line x1="254" y1="105" x2="254" y2="125"/>' +
      '</g>' +
      '<line x1="244" y1="42" x2="244" y2="62" stroke="var(--bad)" stroke-width="2.5" stroke-dasharray="3 2"/>' +
      '<line x1="244" y1="118" x2="244" y2="140" stroke="var(--bad)" stroke-width="2.5" stroke-dasharray="3 2"/>' +
      '<text x="212" y="176" font-size="10" font-weight="bold" text-anchor="middle" fill="var(--bad)">' + l("dsb") + '</text>' +
      '<line x1="336" y1="70" x2="378" y2="52" stroke="var(--bad)" stroke-width="1.8" marker-end="url(#' + mId + ')"/>' +
      '<rect x="382" y="24" width="148" height="52" rx="5" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1.5"/>' +
      '<text x="456" y="46" font-size="9.5" font-weight="bold" text-anchor="middle" fill="var(--bad)">' + l("out1a") + '</text>' +
      '<text x="456" y="63" font-size="9.5" font-weight="bold" text-anchor="middle" fill="var(--bad)">' + l("out1b") + '</text>' +
      '<line x1="336" y1="114" x2="378" y2="132" stroke="var(--good)" stroke-width="1.8" marker-end="url(#' + mId + ')"/>' +
      '<rect x="382" y="108" width="148" height="52" rx="5" fill="var(--good-soft)" stroke="var(--good)" stroke-width="1.5"/>' +
      '<text x="456" y="130" font-size="9.5" font-weight="bold" text-anchor="middle" fill="var(--good)">' + l("out2a") + '</text>' +
      '<text x="456" y="147" font-size="9.5" font-weight="bold" text-anchor="middle" fill="var(--good)">' + l("out2b") + '</text>' +
      '</svg><figcaption>' + l("cap") + '</figcaption></figure>';
  }

  IB.registerTopic({
    id: "D1.3",
    slug: "d1-3",
    theme: "D",
    level: 1,
    ahlOnly: false,
    title: L("Mutation and gene editing", "突然変異と遺伝子編集", "突變與基因編輯"),
    guidingQuestions: [
      L("How do gene mutations occur?", "遺伝子の突然変異はどのようにして起こるか。", "基因突變是如何發生的？"),
      L("What are the consequences of gene mutation?", "遺伝子突然変異の結果として何が生じるか。", "基因突變會帶來甚麼後果？")
    ],
    summary: L(
      "Gene mutations are random molecular changes to DNA base sequences — substitutions, insertions, or deletions — caused by replication errors or mutagens such as UV radiation and carcinogenic chemicals. Whether a mutation has no effect, alters one amino acid, introduces a premature stop, or shifts the entire reading frame depends on its location and genetic code degeneracy, and only germ-cell mutations pass to offspring as the original source of all genetic variation. At HL, you study gene knockouts, targeted CRISPR–Cas9 genome editing and its ethics, and why some DNA sequences stay highly conserved across species.",
      "遺伝子突然変異は、複製の誤りや紫外線・発がん性化学物質などの変異原によって DNA 塩基配列に生じるランダムな分子変化（置換・挿入・欠失）です。影響が出ないか、1つのアミノ酸が変わるか、早期終止となるか、あるいは読み枠全体がずれるかは位置と遺伝暗号の縮重に左右され、生殖細胞の変異だけが子に受け継がれてすべての遺伝的変異の根源となります。HL では遺伝子ノックアウト、CRISPR–Cas9 による標的遺伝子編集と倫理的課題、および保存配列が種を超えて維持される仮説を学びます。",
      "基因突變是 DNA 鹼基序列在分子層面的隨機結構改變（置換、插入或缺失），可由複製錯誤或紫外線、致癌化學物等誘變劑引起。突變最終是毫無影響、改變單一氨基酸、提早終止還是令整個閱讀框移位，取決於位置與遺傳密碼簡併性；只有生殖細胞突變會遺傳給後代，構成所有遺傳變異的原始來源。HL 進一步探討基因敲除、CRISPR–Cas9 靶向基因編輯與倫理爭議，以及解釋高度保守序列的兩個假說。"
    ),

    sections: [
      {
        ref: "D1.3.1",
        ahl: false,
        heading: L(
          "Gene mutations at the molecular level",
          "分子レベルにおける遺伝子突然変異",
          "分子層面的基因突變"
        ),
        body: L(
          "<p>A <span class=\"term\">gene mutation</span> is a structural change in the nucleotide base sequence of a gene at the molecular level (typically affecting one or a few nucleotides rather than whole chromosomes). Three primary molecular types exist:</p>" +
          "<table>" +
          "<tr><th>Mutation type</th><th>Molecular change</th><th>Effect on total DNA length</th></tr>" +
          "<tr><td><strong>Base substitution</strong></td><td>One nucleotide base pair is replaced by a different pair (e.g. A–T changed to G–C).</td><td>Unchanged</td></tr>" +
          "<tr><td><strong>Insertion</strong></td><td>One or more extra nucleotide pairs are added into the DNA sequence.</td><td>Increases</td></tr>" +
          "<tr><td><strong>Deletion</strong></td><td>One or more nucleotide pairs are removed from the DNA sequence.</td><td>Decreases</td></tr>" +
          "</table>",
          "<p><span class=\"term\">遺伝子突然変異 (gene mutation)</span> とは、遺伝子を構成する DNA の塩基配列が分子レベルで変化することです（染色体全体ではなく1個〜数個のヌクレオチドの変化）。主に次の3種類に分類されます。</p>" +
          "<table>" +
          "<tr><th>突然変異の種類</th><th>分子レベルの変化</th><th>DNA 全長への影響</th></tr>" +
          "<tr><td><strong>塩基置換 (base substitution)</strong></td><td>ある塩基対が別の塩基対に置き換わる（例：A–T が G–C に変化）。</td><td>変わらない</td></tr>" +
          "<tr><td><strong>挿入 (insertion)</strong></td><td>1個または複数の余分なヌクレオチド対が配列に入り込む。</td><td>長くなる</td></tr>" +
          "<tr><td><strong>欠失 (deletion)</strong></td><td>1個または複数のヌクレオチド対が配列から失われる。</td><td>短くなる</td></tr>" +
          "</table>",
          "<p><span class=\"term\">基因突變 (gene mutation)</span> 是基因在分子層面發生的鹼基序列結構改變（通常涉及單個或少數核苷酸，而非整條染色體變異）。主要分為三類：</p>" +
          "<table>" +
          "<tr><th>突變類型</th><th>分子層面的改變</th><th>對 DNA 總長度的影響</th></tr>" +
          "<tr><td><strong>鹼基置換 (base substitution)</strong></td><td>一個核苷酸鹼基對被另一種鹼基對取代（例如 A–T 變成 G–C）。</td><td>不變</td></tr>" +
          "<tr><td><strong>插入 (insertion)</strong></td><td>一個或多個額外核苷酸對加進 DNA 序列之中。</td><td>增加</td></tr>" +
          "<tr><td><strong>缺失 (deletion)</strong></td><td>從 DNA 序列中失去一個或多個核苷酸對。</td><td>減少</td></tr>" +
          "</table>"
        )
      },

      {
        ref: "D1.3.2–3",
        ahl: false,
        heading: L(
          "Consequences of substitutions, insertions and deletions",
          "塩基置換・挿入・欠失による影響",
          "鹼基置換、插入與缺失的後果"
        ),
        widget: "mutation-crispr",
        widgetOptions: { tab: 0 },
        body: L(
          "<p><strong>1. Consequences of base substitutions and SNPs (D1.3.2):</strong></p>" +
          "<p>A single-base difference found at a specific genome position within a population is called a <span class=\"term\">single-nucleotide polymorphism (SNP)</span>. Its effect depends on location and codon structure:</p>" +
          "<ul>" +
          "<li><strong>In non-coding DNA:</strong> substitutions in neutral intergenic DNA between genes usually have <strong>no effect</strong> on phenotype (unless they alter a regulatory promoter sequence).</li>" +
          "<li><strong>In coding regions — <span class=\"term\">silent (same-sense) mutation</span>:</strong> because the genetic code is <strong>degenerate</strong>, changing the third base of a codon often produces a synonymous codon for the <strong>same amino acid</strong> (e.g. <code>UUU → UUC</code>, both Phe), leaving the polypeptide unchanged.</li>" +
          "<li><strong>In coding regions — <span class=\"term\">missense mutation</span>:</strong> the new codon specifies a <strong>different amino acid</strong> (e.g. sickle cell <code>GAG → GUG</code> changing Glu to Val). The impact varies from negligible (if similar R-group at a non-critical site) to severe (if R-group polarity/charge changes at an active site or protein surface).</li>" +
          "<li><strong>In coding regions — <span class=\"term\">nonsense mutation</span>:</strong> an amino acid codon mutates into a <strong>premature stop codon</strong> (<code>UAA</code>, <code>UAG</code>, or <code>UGA</code>), halting translation early and yielding a shortened, usually non-functional polypeptide.</li>" +
          "</ul>" +
          "<p><strong>2. Insertions, deletions and frameshift mutations (D1.3.3):</strong></p>" +
          "<p>Because mRNA is read in non-overlapping triplets, inserting or deleting a number of bases that is <strong>not a multiple of 3</strong> (such as 1, 2, or 4 nucleotides) causes a <span class=\"term\">frameshift mutation</span>. Every triplet downstream of the mutation is regrouped into an altered <strong>reading frame</strong>, scrambling all subsequent amino acids and commonly introducing a premature stop codon, almost always destroying protein function. (By contrast, inserting or deleting an exact multiple of 3 bases adds or removes whole amino acids without shifting downstream codons.)</p>" +
          mutationTypesSvg("en") +
          "<p>Test base substitutions, insertions and deletions on a live DNA-to-protein sequence in the interactive below.</p>",
          "<p><strong>1. 塩基置換と SNP の影響 (D1.3.2)：</strong></p>" +
          "<p>集団内でゲノムの特定位置にみられる1塩基の違いは <span class=\"term\">一塩基多型 (SNP)</span> と呼ばれます。その影響は変異の場所とコドンによって異なります。</p>" +
          "<ul>" +
          "<li><strong>非コード領域での置換：</strong>遺伝子間にある中立的な非コード DNA の変異は通常表現型に<strong>影響しません</strong>（プロモーターなど制御配列を除く）。</li>" +
          "<li><strong>コード領域 — <span class=\"term\">同義（サイレント）突然変異 (silent mutation)</span>：</strong>遺伝暗号の<strong>縮重</strong>により、変異後のコドンが元のコドンと<strong>同じアミノ酸</strong>を指定する場合（例：<code>UUU → UUC</code> はどちらも Phe）、ポリペプチドは全く変わりません。</li>" +
          "<li><strong>コード領域 — <span class=\"term\">ミスセンス突然変異 (missense mutation)</span>：</strong>変異後のコドンが<strong>異なるアミノ酸</strong>を指定します（例：鎌状赤血球症の <code>GAG → GUG</code> で Glu → Val）。影響はほぼ無害な場合から、活性部位や表面性質を変えて重篤になる場合まで様々です。</li>" +
          "<li><strong>コード領域 — <span class=\"term\">ナンセンス突然変異 (nonsense mutation)</span>：</strong>アミノ酸コドンが<strong>早期終止コドン</strong>（<code>UAA</code>, <code>UAG</code>, <code>UGA</code>）に変わり、翻訳が途中で打ち切られて短い非機能性ポリペプチドになります。</li>" +
          "</ul>" +
          "<p><strong>2. 挿入・欠失とフレームシフト突然変異 (D1.3.3)：</strong></p>" +
          "<p>mRNA は重複しない 3塩基ずつで読まれるため、<strong>3 の倍数でない個数</strong>（1、2、4塩基など）が挿入または欠失すると <span class=\"term\">フレームシフト突然変異 (frameshift mutation)</span> が起こります。変異点より下流のすべてのコドンの区切り（読み枠）がずれてそれ以降のアミノ酸配列がすべて書き換わり、多くの場合すぐに終止コドンが現れて機能しないタンパク質になります。（3塩基の挿入・欠失は下流の読み枠をずらさず、1アミノ酸だけが増減します。）</p>" +
          mutationTypesSvg("ja") +
          "<p>下のインタラクティブで塩基置換・挿入・欠失がポリペプチド配列に与える変化を実験してみましょう。</p>",
          "<p><strong>1. 鹼基置換與單核苷酸多態性 (SNP) 的後果 (D1.3.2)：</strong></p>" +
          "<p>族群中基因組特定位置上的單一鹼基差異稱為<span class=\"term\">單核苷酸多態性 (SNP)</span>，其影響取決於位置與密碼子結構：</p>" +
          "<ul>" +
          "<li><strong>在非編碼 DNA 中：</strong>發生在基因之間中性非編碼 DNA 的置換通常對性狀<strong>沒有影響</strong>（除非改變了調控啟動子序列）。</li>" +
          "<li><strong>編碼區 — <span class=\"term\">靜默／同義突變 (silent mutation)</span>：</strong>由於遺傳密碼具有<strong>簡併性</strong>，改變密碼子第 3 位常仍編碼<strong>相同氨基酸</strong>（例如 <code>UUU → UUC</code> 皆為 Phe），多肽序列完全不變。</li>" +
          "<li><strong>編碼區 — <span class=\"term\">錯義突變 (missense mutation)</span>：</strong>新密碼子指定了<strong>另一種氨基酸</strong>（例如鐮狀細胞貧血 <code>GAG → GUG</code> 使 Glu 變 Val）。影響視乎部位與 R 基性質差異，可輕微亦可致命。</li>" +
          "<li><strong>編碼區 — <span class=\"term\">無義突變 (nonsense mutation)</span>：</strong>氨基酸密碼子變成<strong>提早終止密碼子</strong>（<code>UAA</code>、<code>UAG</code> 或 <code>UGA</code>），令翻譯提早中止並產生截短、通常無功能的蛋白質。</li>" +
          "</ul>" +
          "<p><strong>2. 插入、缺失與移碼突變 (D1.3.3)：</strong></p>" +
          "<p>mRNA 以不重疊的三聯體讀取，若插入或缺失的鹼基數目<strong>不是 3 的倍數</strong>（如 1、2 或 4 個核苷酸），便會引發<span class=\"term\">移碼突變 (frameshift mutation)</span>。突變位點下游的所有密碼子閱讀框完全移位，後續幾乎全部氨基酸改變並常提早出現終止密碼子，通常令蛋白質喪失功能。（相比之下，剛好插入或缺失 3 個鹼基只增減單個氨基酸，不影響下游閱讀框。）</p>" +
          mutationTypesSvg("zh") +
          "<p>請使用下方互動模擬器測試鹼基置換、插入與缺失對蛋白質序列的影響。</p>"
        ),
        deeper: L(
          "<p><strong>Worked mutation trace and why insertion/deletion position matters:</strong></p>" +
          "<p>Compare a 1-base insertion near the <strong>start</strong> of a coding sequence versus near the <strong>very end</strong>:</p>" +
          "<ul>" +
          "<li><strong>Early frameshift (near 5′ end):</strong> almost 100% of the polypeptide downstream is scrambled or truncated early → complete loss of function.</li>" +
          "<li><strong>Late frameshift (last 2 codons):</strong> most of the protein folds normally, so partial function may remain.</li>" +
          "<li><strong>3-base deletion (in-frame):</strong> removes 1 amino acid while preserving the downstream reading frame (for instance, deletion of 3 bp in the human CFTR chloride channel gene removes a single Phe residue).</li>" +
          "</ul>" +
          "<p><strong>Mark-scheme precision:</strong> never say a frameshift \"changes all amino acids\"; write that it \"alters the reading frame for <strong>all codons downstream of the mutation</strong>\" (codons upstream remain unchanged!).</p>",
          "<p><strong>挿入・欠失が起こる位置と影響の大きさ（採点の注意点）：</strong></p>" +
          "<ul>" +
          "<li><strong>開始コドン付近でのフレームシフト：</strong>それより下流のほぼ全領域のアミノ酸が入れ替わるか早期終止するため、機能は完全に失われます。</li>" +
          "<li><strong>終止コドン直前でのフレームシフト：</strong>タンパク質の大部分は正常に折りたたまれるため、機能の一部が残ることがあります。</li>" +
          "<li><strong>3塩基の欠失（インフレーム）：</strong>下流の読み枠は維持され、アミノ酸 1 個だけが欠けます（例：ヒト CFTR 遺伝子の 3塩基欠失による Phe 1個の欠損）。</li>" +
          "</ul>" +
          "<p><strong>採点の要点：</strong>「すべてのアミノ酸が変わる」ではなく「<strong>変異部位より下流の</strong>コドンの読み枠が変わる」（上流は変わらない）と正確に書きましょう。</p>",
          "<p><strong>突變位置對移碼影響大小的比較（評分重點）：</strong></p>" +
          "<ul>" +
          "<li><strong>接近 5′ 起始端的移碼：</strong>下游幾乎整條多肽序列均被改寫或提早截斷，蛋白質通常完全失活。</li>" +
          "<li><strong>接近 3′ 末端的移碼：</strong>分子前方大部分序列維持正常摺疊，可能保留部分功能。</li>" +
          "<li><strong>3 個鹼基缺失（框內缺失）：</strong>只刪去 1 個氨基酸，下游閱讀框維持正常（例如人類 CFTR 基因缺失 3 個鹼基僅少了一個苯丙氨酸）。</li>" +
          "</ul>" +
          "<p><strong>評分用語精準度：</strong>切勿籠統寫成「改變全部氨基酸」，應寫成「改變<strong>突變位置下游所有密碼子</strong>的閱讀框」（上游密碼子維持不變）。</p>"
        )
      },

      {
        ref: "D1.3.4–5",
        ahl: false,
        heading: L(
          "Causes of mutation and randomness",
          "突然変異の原因とランダム性",
          "突變的成因與隨機性"
        ),
        body: L(
          "<p><strong>1. Causes of gene mutation (D1.3.4):</strong></p>" +
          "<ul>" +
          "<li><strong>Spontaneous replication and repair errors:</strong> despite proofreading (D1.1.9) and cellular DNA repair enzymes, rare base mispairings or strand slippage during DNA replication still escape correction.</li>" +
          "<li><strong><span class=\"term\">Mutagens</span> — high-energy / ionising radiation:</strong> <strong>UV radiation</strong> (causes adjacent pyrimidines to dimerise), <strong>X-rays</strong>, and <strong>gamma rays</strong> (ionise atoms and break sugar–phosphate backbones or modify bases).</li>" +
          "<li><strong>Mutagens — mutagenic chemicals:</strong> carcinogens in <strong>tobacco tar</strong> (e.g. benzo[a]pyrene), industrial solvents such as <strong>benzene</strong>, and endogenous <strong>reactive oxygen species (ROS)</strong> chemically alter bases so they mispair during replication.</li>" +
          "</ul>" +
          "<p><strong>2. Randomness in mutation (D1.3.5):</strong></p>" +
          "<p>Mutations occur <strong>randomly</strong> with respect to an organism's needs. Neither DNA polymerase nor mutagens target specific genes that would be helpful, and organisms possess <strong>no natural mechanism to create a deliberate, adaptive mutation in response to environmental stress</strong>. For example, exposing bacteria to an antibiotic does not cause them to invent a resistance mutation on demand; instead, rare random resistance mutations already existed before exposure and are simply favoured afterwards by natural selection (D4.1).</p>",
          "<p><strong>1. 遺伝子突然変異の原因 (D1.3.4)：</strong></p>" +
          "<ul>" +
          "<li><strong>DNA複製および修復の偶発的エラー：</strong>校正機能 (D1.1.9) や修復機構があっても、ごくまれに塩基の誤対合や鎖のずれが修復されずに残ります。</li>" +
          "<li><strong><span class=\"term\">変異原 (mutagens)</span> — 高エネルギー・電離放射線：</strong><strong>紫外線 (UV)</strong>（隣り合うピリミジン塩基の二量体化）、<strong>X線</strong>、<strong>ガンマ線</strong>（電離作用により骨格切断や塩基損傷を起こす）。</li>" +
          "<li><strong>変異原 — 化学物質：</strong><strong>タバコのタール</strong>に含まれる発がん性物質、<strong>ベンゼン</strong>、細胞呼吸で生じる<strong>活性酸素種 (ROS)</strong> などが塩基を化学修飾し、複製時の誤対合を引き起こします。</li>" +
          "</ul>" +
          "<p><strong>2. 突然変異のランダム性 (D1.3.5)：</strong></p>" +
          "<p>突然変異は生物の必要に対して<strong>無方向（ランダム）</strong>に起こります。DNAポリメラーゼも変異原も特定の有益な遺伝子だけを狙うことはなく、<strong>環境ストレスに応じて都合のよい適応的変異を意図的につくり出す自然な仕組みは存在しません</strong>。たとえば細菌に抗生物質を投与しても、その場で耐性変異がつくられるのではなく、以前からランダムに生じていた耐性変異をもつ個体が自然選択によって生き残るだけです (D4.1)。</p>",
          "<p><strong>1. 基因突變的成因 (D1.3.4)：</strong></p>" +
          "<ul>" +
          "<li><strong>自發性 DNA 複製或修復錯誤：</strong>儘管有校對機制 (D1.1.9) 及修復酶，複製期間極罕見的錯配或滑動仍有機會逃過修正。</li>" +
          "<li><strong><span class=\"term\">誘變劑 (mutagens)</span> — 高能量／電離輻射：</strong><strong>紫外線 (UV)</strong>（令相鄰嘧啶形成二聚體）、<strong>X 射線</strong>及<strong>伽瑪射線</strong>（使原子電離並打斷糖−磷酸骨架或破壞鹼基）。</li>" +
          "<li><strong>誘變劑 — 誘變化學物：</strong><strong>香煙焦油</strong>中的致癌物、<strong>苯 (benzene)</strong>，以及細胞內產生的<strong>活性氧 (ROS)</strong>，會化學修飾鹼基導致複製錯配。</li>" +
          "</ul>" +
          "<p><strong>2. 突變的隨機性 (D1.3.5)：</strong></p>" +
          "<p>突變相對於生物的生存需求是<strong>隨機（無定向）</strong>發生的。誘變劑只會提高整體突變率而不會瞄準特定基因，生物體內亦<strong>沒有任何自然機制能因應環境壓力而刻意製造有利的適應性突變</strong>。例如抗生素不會「誘導」細菌產生抗藥突變，而是原本已隨機出現抗藥突變的少數細菌在環境選擇下存活並繁殖 (D4.1)。</p>"
        ),
        examTip: L(
          "In IB evolution and mutation questions, never write that an organism 'mutated in order to survive' or 'adapted by mutating'. State clearly that mutations occur randomly and independently of environmental need.",
          "「生き残るために変異した」とは絶対に書かないでください。突然変異は環境の必要とは無関係にランダムに生じ、その後に自然選択が働くと記述しましょう。",
          "在演化與突變題目中切忌寫成生物「為了生存而突變」。必須明確指出突變隨機發生，且與環境需要毫無關聯。"
        )
      },

      {
        ref: "D1.3.6–7",
        ahl: false,
        heading: L(
          "Germ-cell vs somatic mutations and genetic variation",
          "生殖細胞変異と体細胞変異、および遺伝的多様性の源",
          "生殖細胞突變對比體細胞突變及遺傳變異來源"
        ),
        body: L(
          "<p><strong>1. Germ-cell versus somatic-cell mutations (D1.3.6):</strong></p>" +
          "<table>" +
          "<tr><th>Feature</th><th>Germ-cell mutation</th><th>Somatic-cell mutation</th></tr>" +
          "<tr><td><strong>Where it occurs</strong></td><td>In gametes (sperm/egg) or germline cells that divide by meiosis to form gametes.</td><td>In non-reproductive body cells (e.g. skin, lung, or colon epithelial cells).</td></tr>" +
          "<tr><td><strong>Inherited by offspring?</strong></td><td><strong>Yes</strong> — if that gamete is fertilised, the mutation is copied into every cell of the offspring and can be passed to future generations.</td><td><strong>No</strong> — stays strictly inside the affected individual and is passed only to clonal daughter cells by mitosis.</td></tr>" +
          "<tr><td><strong>Typical consequences</strong></td><td>Inherited genetic disorders (e.g. sickle cell, haemophilia) or new heritable traits for evolution.</td><td>May cause local tissue malfunction or, if hitting cell-cycle control genes, lead to a <strong>tumour / cancer</strong> (D2.1).</td></tr>" +
          "</table>" +
          "<p><strong>2. Mutation as the original source of all genetic variation (D1.3.7):</strong></p>" +
          "<p>While sexual reproduction shuffles existing alleles (crossing over, random orientation, random fertilisation), <strong>mutation is the only process that creates brand-new alleles</strong> in a gene pool. Because mutations are random changes to already well-tuned proteins and regulatory regions, most are either <strong>neutral</strong> (no effect on fitness) or <strong>harmful</strong>; only occasionally does a mutation prove <strong>beneficial</strong> in a specific environment, providing the raw material upon which natural selection acts.</p>",
          "<p><strong>1. 生殖細胞変異と体細胞変異 (D1.3.6)：</strong></p>" +
          "<table>" +
          "<tr><th>比較項目</th><th>生殖細胞の突然変異 (germ-cell mutation)</th><th>体細胞の突然変異 (somatic-cell mutation)</th></tr>" +
          "<tr><td><strong>発生する細胞</strong></td><td>配偶子（精子・卵）または減数分裂で配偶子をつくる生殖細胞系列。</td><td>生殖に関わらない体細胞（皮膚・肺・大腸上皮など）。</td></tr>" +
          "<tr><td><strong>子孫へ遺伝するか</strong></td><td><strong>はい</strong> — その配偶子が受精すると、子のすべての細胞に受け継がれ次世代以降にも伝わる。</td><td><strong>いいえ</strong> — その個体内に限定され、体細胞分裂で生じるクローン細胞にのみ伝わる。</td></tr>" +
          "<tr><td><strong>主な結果</strong></td><td>遺伝性疾患（鎌状赤血球症・血友病など）や、進化の素材となる新しい遺伝的形質。</td><td>局所的な機能異常や、細胞周期制御遺伝子に変異が蓄積した場合は<strong>腫瘍・がん</strong>を引き起こす (D2.1)。</td></tr>" +
          "</table>" +
          "<p><strong>2. すべての遺伝的変異の起源としての突然変異 (D1.3.7)：</strong></p>" +
          "<p>有性生殖は既存の対立遺伝子を組み替える（乗換え・ランダム配列・受精）だけですが、<strong>全く新しい対立遺伝子を生み出す唯一の源は突然変異</strong>です。既存の機能的な配列へのランダムな変化であるため、ほとんどの変異は<strong>中立</strong>（適応度に無関係）か<strong>有害</strong>ですが、特定の環境下でまれに<strong>有益</strong>となり、自然選択の原動力となります。</p>",
          "<p><strong>1. 生殖細胞突變對比體細胞突變 (D1.3.6)：</strong></p>" +
          "<table>" +
          "<tr><th>比較項目</th><th>生殖細胞突變 (germ-cell mutation)</th><th>體細胞突變 (somatic-cell mutation)</th></tr>" +
          "<tr><td><strong>發生位置</strong></td><td>配子（精子／卵子）或進行減數分裂產生配子的生殖系細胞。</td><td>非生殖性的體細胞（例如皮膚、肺部或結腸上皮細胞）。</td></tr>" +
          "<tr><td><strong>會否遺傳給後代？</strong></td><td><strong>會</strong> — 若該配子受精，突變會複製至後代每一個細胞並代代相傳。</td><td><strong>不會</strong> — 只限於該個體內，僅透過有絲分裂傳給同一有絲分裂克隆的子細胞。</td></tr>" +
          "<tr><td><strong>典型後果</strong></td><td>遺傳病（如鐮狀細胞貧血、血友病）或供演化作用的新可遺傳性狀。</td><td>可造成局部組織異常，若擊中細胞週期調控基因更可能發展為<strong>腫瘤／癌症</strong> (D2.1)。</td></tr>" +
          "</table>" +
          "<p><strong>2. 突變作為一切遺傳變異的原始來源 (D1.3.7)：</strong></p>" +
          "<p>有性生殖只能重組現有的等位基因（互換、隨機排列、隨機受精），<strong>突變才是族群中唯一能創造全新等位基因的過程</strong>。由於突變是對已有精細蛋白質或調控區的隨機改動，大多數突變屬於<strong>中性</strong>（無適應度影響）或<strong>有害</strong>；只在特定環境下偶爾出現<strong>有利</strong>突變，為自然選擇提供演化原材料。</p>"
        ),
        deeper: L(
          "<p><strong>Why 'mutation is random' does not mean every DNA position mutates at the same rate:</strong></p>" +
          "<ul>" +
          "<li><strong>Random with respect to need (D1.3.5):</strong> mutations never occur selectively because an organism would benefit from them.</li>" +
          "<li><strong>Non-uniform biochemical rates (link to D1.3.10 AHL):</strong> certain chromosome regions are methylated hotspots, exposed to mutagens, or repaired less efficiently, so local mutation frequencies vary slightly along chromosomes — yet even at hotspots, mutations remain undirected with respect to fitness benefit.</li>" +
          "</ul>",
          "<p><strong>「突然変異はランダム」の意味と、ゲノム上の変異率の違い：</strong></p>" +
          "<ul>" +
          "<li><strong>適応的必要に対するランダム性 (D1.3.5)：</strong>生物にとって都合がよいから特定の変異が選んで起きることは決してありません。</li>" +
          "<li><strong>生化学的な発生頻度の差 (D1.3.10 AHL とのつながり)：</strong>染色体上の場所によっては変異が起こりやすい部位や DNA 修復効率が高い部位があり局所的な変異率はわずかに異なりますが、適応に有利な方向へ導かれるわけではないという点でやはりランダムです。</li>" +
          "</ul>",
          "<p><strong>為何「突變是隨機的」並不表示基因組每個位置的突變率完全相等：</strong></p>" +
          "<ul>" +
          "<li><strong>相對於生存需要而言是隨機的 (D1.3.5)：</strong>突變絕不會因為某個特徵有利於生物而刻意發生。</li>" +
          "<li><strong>局部生化突變率差異（銜接 D1.3.10 AHL）：</strong>染色體上部分區域受染色質保護或修復效率不同，令各處突變率略有高低；但即使在突變熱點，突變依然無定向且不考慮適應優勢。</li>" +
          "</ul>"
        )
      },

      {
        ref: "D1.3.8",
        ahl: true,
        heading: L(
          "Gene knockout for investigating gene function (AHL)",
          "遺伝子ノックアウトによる遺伝子機能の解明 (AHL)",
          "利用基因敲除研究基因功能 (AHL)"
        ),
        body: L(
          "<p>To determine what a specific gene normally does inside a living organism, geneticists use a technique called <span class=\"term\">gene knockout</span>: deliberately altering or disrupting the target gene in DNA so that it is rendered completely <strong>inoperative</strong> (producing no functional mRNA or protein).</p>" +
          "<ul>" +
          "<li><strong>Experimental design:</strong> researchers generate homozygous knockout organisms (commonly knockout mice, <em>Mus musculus</em>, or yeast/plant lines) and raise them alongside genetically matched <strong>wild-type controls</strong> under identical environmental conditions.</li>" +
          "<li><strong>Deducing function:</strong> any altered behaviour, metabolic defect, developmental failure, or disease resistance observed in the knockout compared with the wild type reveals the normal physiological role of the inactivated gene.</li>" +
          "<li><strong>Example:</strong> knocking out a leptin receptor gene produces severely obese mice despite abundant food signals, demonstrating that the gene is essential for appetite satiety signalling.</li>" +
          "</ul>",
          "<p>ある特定の遺伝子が生体内でどのような働きを担っているかを調べるため、遺伝学者は <span class=\"term\">遺伝子ノックアウト (gene knockout)</span> という手法を用います。これは標的遺伝子の DNA 配列を意図的に改変・破壊して完全に<strong>機能不全（不活性化）</strong>にし、機能的な mRNA やタンパク質をつくらせない技術です。</p>" +
          "<ul>" +
          "<li><strong>実験の組み立て：</strong>標的遺伝子を欠損させたホモ接合のノックアウト個体（マウス <em>Mus musculus</em> や酵母・シロイヌナズナなど）を作製し、遺伝的背景が一致した正常な<strong>野生型対照群 (wild type)</strong> と同一環境下で比較します。</li>" +
          "<li><strong>機能の推定：</strong>ノックアウト個体に現れた代謝異常・行動変化・発生障害・疾患感受性の変化から、その遺伝子が本来担っていた正常機能を逆算して特定します。</li>" +
          "</ul>",
          "<p>為了找出某個特定基因在生物體內的正常功能，遺傳學家採用<span class=\"term\">基因敲除 (gene knockout)</span> 技術：刻意修改或破壞目標基因的 DNA 序列使其完全<strong>喪失功能</strong>（不再產生具功能的 mRNA 或蛋白質）。</p>" +
          "<ul>" +
          "<li><strong>實驗設計：</strong>培育純合子基因敲除生物（例如基因敲除小鼠 <em>Mus musculus</em>），並在完全相同的環境條件下與遺傳背景一致的<strong>野生型對照組 (wild type)</strong> 比較。</li>" +
          "<li><strong>推斷基因功能：</strong>敲除生物相較野生型出現的任何表型異常（例如代謝缺陷、發育障礙或行為變化），即反映該被失活基因原本所承擔的生理功能。</li>" +
          "</ul>"
        )
      },

      {
        ref: "D1.3.9",
        ahl: true,
        heading: L(
          "CRISPR–Cas9 gene editing and ethical evaluation (AHL)",
          "CRISPR–Cas9 による遺伝子編集と倫理的評価 (AHL)",
          "CRISPR–Cas9 基因編輯與倫理評估 (AHL)"
        ),
        widget: "mutation-crispr",
        widgetOptions: { tab: 1 },
        body: L(
          "<p><span class=\"term\">CRISPR–Cas9</span> is a precise genome-editing system adapted from a natural bacterial immune defence against bacteriophages (where CRISPR arrays store short viral DNA spacers to recognise and cut returning phage DNA).</p>" +
          "<p><strong>How engineered CRISPR–Cas9 works:</strong></p>" +
          "<ol>" +
          "<li>Scientists design a synthetic ~20-nucleotide <span class=\"term\">guide RNA (gRNA)</span> complementary to the target DNA sequence inside the gene of interest.</li>" +
          "<li>The guide RNA binds to the endonuclease enzyme <span class=\"term\">Cas9</span>, forming a ribonucleoprotein complex that scans genomic DNA.</li>" +
          "<li>When the ~20-nt guide RNA finds its exact complementary target sequence by base pairing, Cas9 cleaves both strands of the DNA helix to create a targeted <strong>double-strand break</strong>.</li>" +
          "<li>Cellular DNA repair enzymes then either rejoin the broken ends imperfectly (inserting/deleting a few nucleotides to cause a <strong>gene knockout</strong>) or, if a donor repair DNA template is co-delivered, rewrite the sequence to <strong>correct a mutation or insert a new allele</strong>.</li>" +
          "</ol>" +
          crisprSvgClean("en") +
          "<p><strong>Applications and ethical evaluation:</strong></p>" +
          "<ul>" +
          "<li><strong>Medicine:</strong> somatic CRISPR therapy editing bone-marrow stem cells to treat single-gene blood disorders such as sickle cell anaemia and beta-thalassaemia, or engineering T-cells against cancer.</li>" +
          "<li><strong>Agriculture:</strong> developing disease-resistant crops, drought-tolerant cereals, or allergen-free foods without necessarily introducing foreign DNA from unrelated species.</li>" +
          "<li><strong>Ethical & safety concerns:</strong> (1) <strong>germline editing</strong> (editing embryos/gametes) creates heritable changes passed to unborn descendants without their consent; (2) <strong>off-target cuts</strong> at similar unintended DNA sequences could trigger cancer or developmental abnormalities; (3) high therapy costs raise <strong>global equity</strong> issues; and (4) debate over therapeutic treatment versus non-medical genetic enhancement.</li>" +
          "</ul>" +
          "<p>Design a guide RNA and test CRISPR–Cas9 cleavage and knockout versus template repair in the interactive below.</p>",
          "<p><span class=\"term\">CRISPR–Cas9</span> は、もともと細菌がバクテリオファージ（ウイルス）の侵入を防ぐ自然の防御機構（過去のウイルス配列を CRISPR 配列に記憶し、再侵入時に切断する仕組み）を応用した精密な遺伝子編集技術です。</p>" +
          "<p><strong>遺伝子編集ツールとしての仕組み：</strong></p>" +
          "<ol>" +
          "<li>研究者は標的遺伝子の塩基配列に相補的な約 20 塩基の合成 <span class=\"term\">ガイド RNA (guide RNA)</span> を設計する。</li>" +
          "<li>ガイド RNA は DNA 切断酵素（エンドヌクレアーゼ）である <span class=\"term\">Cas9</span> と複合体を形成する。</li>" +
          "<li>ガイド RNA がゲノム中から相補的な標的配列を塩基対合によって見つけ出すと、Cas9 が DNA の2本鎖を同時に切断し、狙った位置に<strong>二本鎖切断 (double-strand break)</strong> をつくる。</li>" +
          "<li>細胞内の修復機構が働く際、鋳型がなければ数塩基の挿入・欠失が生じて<strong>遺伝子ノックアウト</strong>になり、修復用の DNA 鋳型を一緒に導入すれば変異を修正したり新しい対立遺伝子を挿入したりできる。</li>" +
          "</ol>" +
          crisprSvgClean("ja") +
          "<p><strong>応用と倫理的課題：</strong></p>" +
          "<ul>" +
          "<li><strong>医療：</strong>骨髄幹細胞の体細胞編集による鎌状赤血球症・βサラセミアの治療、がん免疫療法用 T 細胞の改変など。</li>" +
          "<li><strong>農業：</strong>他種の外来遺伝子を残さずに耐病性・乾燥耐性・高品質作物を作出する。</li>" +
          "<li><strong>倫理・安全面の懸念：</strong>(1) 胚や配偶子への<strong>生殖細胞系列編集</strong>は同意を得られない将来世代へ遺伝する、(2) 類似配列への<strong>オフターゲット切断 (off-target cuts)</strong> が発がんや発生異常を招く恐れがある、(3) 高額な治療費による医療格差、(4) 治療と非医療的「エンハンスメント（能力増強）」の境界。</li>" +
          "</ul>" +
          "<p>下のインタラクティブでガイド RNA を設計し、Cas9 切断・ノックアウト・鋳型修復の仕組みを試してみましょう。</p>",
          "<p><span class=\"term\">CRISPR–Cas9</span> 是一套改編自細菌天然抗病毒防禦系統（利用 CRISPR 間隔序列記憶並切割再次入侵噬菌體 DNA）的精準基因組編輯工具。</p>" +
          "<p><strong>工程化 CRISPR–Cas9 的運作步驟：</strong></p>" +
          "<ol>" +
          "<li>科學家設計一段長約 20 個核苷酸、與目標基因 DNA 序列互補的合成<span class=\"term\">引導 RNA (guide RNA, gRNA)</span>。</li>" +
          "<li>引導 RNA 與內切核酸酶 <span class=\"term\">Cas9</span> 結合組成複合體並掃描基因組 DNA。</li>" +
          "<li>當約 20 nt 的引導 RNA 透過互補鹼基配對鎖定目標位點時，Cas9 在該處同時切斷兩條 DNA 鏈，造成精準的<strong>雙鏈斷裂 (double-strand break)</strong>。</li>" +
          "<li>細胞修復斷口時，若無修復模板便容易出現小段插入或缺失而導致<strong>基因敲除</strong>；若同時提供修復 DNA 模板，則可修正致病突變或插入指定序列。</li>" +
          "</ol>" +
          crisprSvgClean("zh") +
          "<p><strong>應用與倫理安全評估：</strong></p>" +
          "<ul>" +
          "<li><strong>醫學應用：</strong>在體細胞（如骨髓幹細胞）進行 CRISPR 編輯治療鐮狀細胞貧血及 β-地中海貧血等單基因遺傳病，或改造抗癌 T 細胞。</li>" +
          "<li><strong>農業應用：</strong>無須引入遠緣物種外來基因即可培育抗病蟲害、耐旱或改良營養價值的農作物。</li>" +
          "<li><strong>倫理與安全爭議：</strong>(1) <strong>生殖系編輯</strong>（編輯胚胎或配子）會將改變永久遺傳給無法表達同意的後代；(2) 在相似 DNA 序列發生<strong>脫靶切割 (off-target cuts)</strong> 可能誘發癌症或發育異常；(3) 昂貴療法帶來社會公平與可及性問題；(4) 醫療治療與非醫療基因增強之間的倫理界線。</li>" +
          "</ul>" +
          "<p>請在下方互動工具設計引導 RNA，比較 CRISPR–Cas9 雙鏈切割後的基因敲除與模板修復結果。</p>"
        ),
        deeper: L(
          "<p><strong>Evaluating CRISPR–Cas9 ethics in IB Paper 2 (Somatic vs Germline):</strong></p>" +
          "<table>" +
          "<tr><th>Criterion</th><th>Somatic CRISPR editing (e.g. blood stem cells)</th><th>Germline CRISPR editing (embryos / gametes)</th></tr>" +
          "<tr><td><strong>Heritability</strong></td><td>Restricted to treated patient's body; <strong>not inherited</strong> by children.</td><td><strong>Inherited</strong> in every cell of offspring and all future descendants.</td></tr>" +
          "<tr><td><strong>Consent</strong></td><td>Patient (or legal guardian) gives informed consent.</td><td>Future generations cannot consent to permanent edits to their genome.</td></tr>" +
          "<tr><td><strong>Precautionary principle</strong></td><td>Off-target cuts affect one individual and can be monitored clinically.</td><td>Any off-target mutation or unintended ecological/genetic consequence spreads irreversibly across generations; broad international moratorium applies to clinical germline births.</td></tr>" +
          "</table>",
          "<p><strong>IB Paper 2 における CRISPR–Cas9 倫理評価の整理（体細胞 vs 生殖細胞系列）：</strong></p>" +
          "<table>" +
          "<tr><th>評価軸</th><th>体細胞編集（例：患者の骨髄幹細胞）</th><th>生殖細胞系列編集（胚・配偶子）</th></tr>" +
          "<tr><td><strong>遺伝性</strong></td><td>患者本人の体細胞に限られ、子に<strong>遺伝しない</strong>。</td><td>子のすべての細胞と将来世代へ<strong>遺伝する</strong>。</td></tr>" +
          "<tr><td><strong>同意 (インフォームド・コンセント)</strong></td><td>患者本人がリスクと利益を理解して同意できる。</td><td>生まれてくる将来世代は恒久的なゲノム改変に同意できない。</td></tr>" +
          "<tr><td><strong>予防原則</strong></td><td>オフターゲット変異のリスクは本人の範囲で臨床監視できる。</td><td>予期せぬオフターゲット変異が不可逆的に次世代へ拡散する恐れがあり、臨床適用には国際的な厳しい規制・禁止措置がとられている。</td></tr>" +
          "</table>",
          "<p><strong>IB Paper 2 CRISPR–Cas9 倫理評估框架（體細胞對比生殖系編輯）：</strong></p>" +
          "<table>" +
          "<tr><th>評估準則</th><th>體細胞 CRISPR 編輯（如骨髓幹細胞）</th><th>生殖系 CRISPR 編輯（胚胎／配子）</th></tr>" +
          "<tr><td><strong>遺傳性</strong></td><td>僅限接受治療的患者體內，<strong>不會遺傳</strong>給子女。</td><td>存在於後代每個細胞並<strong>代代遺傳</strong>至未來子孫。</td></tr>" +
          "<tr><td><strong>知情同意</strong></td><td>患者本人可作出知情同意決定。</td><td>未來尚未出生的後代無法對永久基因改動表達同意。</td></tr>" +
          "<tr><td><strong>預防原則</strong></td><td>脫靶切割風險局限於單一患者並可受臨床監測。</td><td>任何脫靶突變或未知遺傳後果將不可逆轉地在族群中延續，故國際醫學界普遍禁止臨床生殖系基因編輯嬰兒出生。</td></tr>" +
          "</table>"
        ),
        examTip: L(
          "Always name BOTH CRISPR components in exam answers: a synthetic <strong>guide RNA (~20 bases)</strong> providing target specificity via complementary base pairing, and the <strong>Cas9 endonuclease</strong> that makes the double-strand cut.",
          "記述問題では必ず2つの要素を明記しましょう：標的配列と相補的に結合して特異性を決める<strong>約20塩基のガイド RNA</strong>と、二本鎖切断を行うエンドヌクレアーゼ <strong>Cas9</strong> です。",
          "回答考試題時務必同時點出 CRISPR 兩大組件：藉互補鹼基配對鎖定目標的<strong>約 20 個核苷酸引導 RNA</strong>，以及負責切割雙鏈的內切核酸酶 <strong>Cas9</strong>。"
        )
      },

      {
        ref: "D1.3.10",
        ahl: true,
        heading: L(
          "Hypotheses for conserved and highly conserved sequences (AHL)",
          "保存配列・高度保存配列に関する2つの仮説 (AHL)",
          "解釋保守及高度保守序列的兩個假說 (AHL)"
        ),
        body: L(
          "<p>When biologists align genomes across distantly related species (such as humans, mice, plants and fungi), most DNA sequences accumulate substitutions steadily over millions of years. Yet certain sequences — called <span class=\"term\">conserved sequences</span> or <strong>highly conserved sequences</strong> — remain nearly or completely identical across vast evolutionary timescales. Classic examples include genes for <strong>histone proteins</strong> (e.g. histone H4), <strong>ribosomal RNA (rRNA)</strong>, <strong>cytochrome c</strong>, and key developmental regulatory non-coding elements.</p>" +
          "<p>IB requires two scientific hypotheses explaining why these sequences show so little variation:</p>" +
          "<ol>" +
          "<li><strong>Essential function and purifying natural selection:</strong> the sequence performs such a vital structural, catalytic, or regulatory role (for instance, histone H4 wrapping DNA tightly in nucleosomes, or rRNA forming the ribosome's catalytic core) that almost any nucleotide change disrupts protein or RNA function, lowers survival/reproduction, and is rapidly eliminated by <strong>purifying (negative) natural selection</strong>.</li>" +
          "<li><strong>Slower local mutation rates:</strong> specific chromosomal regions may mutate more slowly because tighter chromatin packaging shields DNA from chemical mutagens, base chemistry at those sites is less prone to damage, or local DNA repair enzymes operate with unusually high accuracy.</li>" +
          "</ol>",
          "<p>ヒト・マウス・植物・菌類など遠縁な種のゲノムを比較すると、多くの配列では数億年の間に塩基置換が蓄積しています。それにもかかわらず、膨大な進化の時間を経てもほとんど変化していない配列があり、<span class=\"term\">保存配列 (conserved sequences)</span> または<strong>高度保存配列</strong>と呼ばれます（例：<strong>ヒストンタンパク質</strong>遺伝子、<strong>rRNA</strong> 遺伝子、<strong>シトクロム c</strong> 遺伝子、重要な発生制御の非コード領域など）。</p>" +
          "<p>IB ではこれを説明する<strong>2つの仮説</strong>を学びます。</p>" +
          "<ol>" +
          "<li><strong>必須の機能と純化自然選択 (purifying natural selection)：</strong>その配列が生命維持に不可欠な構造・触媒・制御機能（例：ヌクレオソームで DNA を巻くヒストン H4、リボソーム触媒中心の rRNA）を担っているため、ほとんどどの変異も適応度を下げ、自然選択によって速やかに排除される。</li>" +
          "<li><strong>局所的に低い突然変異率：</strong>染色体上の特定領域では、クロマチン構造が密で変異原から保護されていたり、DNA 修復酵素の修復効率がきわめて高かったりするため、そもそも変異が生じる速度が他より遅い。</li>" +
          "</ol>",
          "<p>當生物學家比對人類、小鼠、植物與真菌等遠緣物種的基因組時，大部分序列在億萬年間不斷累積鹼基改變；然而某些稱為<span class=\"term\">保守序列 (conserved sequences)</span> 或<strong>高度保守序列</strong>的區段卻跨越極長演化時間仍幾乎完全相同，例如<strong>組蛋白基因</strong>（如組蛋白 H4）、<strong>核糖體 RNA (rRNA)</strong>、<strong>細胞色素 c</strong> 以及關鍵發育調控非編碼區域。</p>" +
          "<p>IB 課程要求掌握解釋高度保守序列的<strong>兩個科學假說</strong>：</p>" +
          "<ol>" +
          "<li><strong>關鍵功能與純化自然選擇 (purifying natural selection)：</strong>該序列承擔極為關鍵的結構、催化或調控功能（例如組蛋白包裝 DNA、rRNA 構成核糖體催化核心），幾乎任何突變都會破壞功能並降低存活率與繁殖力，因而迅速被自然選擇淘汰。</li>" +
          "<li><strong>較低的局部突變率：</strong>染色體上部分區域可能因染色質緊密包裝而減少接觸誘變劑、局部鹼基化學性質較穩定，或局部 DNA 修復機制效率特別高，導致每代新發生的突變本身較少。</li>" +
          "</ol>"
        )
      }
    ],

    natureOfScience: [
      L(
        "<strong>Ethical evaluation of human germline versus somatic editing:</strong> Scientists and bioethicists distinguish somatic CRISPR therapy (treating only a consenting patient's own body cells) from human germline editing (altering embryos or gametes so edits become permanent across future generations). Balancing potential elimination of severe inherited diseases against unknown long-term biological and social harms requires broad international ethical oversight.",
        "<strong>ヒト生殖細胞系列編集と体細胞編集の倫理的評価：</strong>科学者と生命倫理学者は、同意した患者本人だけに影響する体細胞 CRISPR 治療と、将来世代へ永続的に伝わる生殖細胞系列編集を明確に区別しています。重篤な遺伝病を防ぐ恩恵と、未知の長期リスク・社会的影響のバランスをとるため、国際的な倫理監視が求められます。",
        "<strong>人類生殖系對比體細胞基因編輯的倫理評估：</strong>科學家與生命倫理學者嚴格區分體細胞 CRISPR 治療（只影響表示知情同意的患者本身）與人類生殖系編輯（改動胚胎或配子並永久遺傳給後代）。在權衡根除嚴重遺傳病的潛在益處與未知的長期生物及社會風險時，必須依靠廣泛的國際倫理監管。"
      ),
      L(
        "<strong>The precautionary principle and off-target mutations:</strong> Because CRISPR–Cas9 can occasionally cleave genomic sequences that only partially resemble the 20-nucleotide guide RNA (off-target cuts), the precautionary principle places the burden of proof on researchers to verify genome-wide safety and reversibility before releasing gene-edited crops, gene drives, or clinical therapies.",
        "<strong>予防原則とオフターゲット変異：</strong>CRISPR–Cas9 は約 20 塩基のガイド RNA に部分的に似た別の配列を誤って切断（オフターゲット切断）する可能性があるため、予防原則に基づき、遺伝子編集作物・遺伝子ドライブ・医療応用を実用化する前に研究者側が全ゲノムの安全性を厳格に検証する責任を負います。",
        "<strong>預防原則與脫靶突變：</strong>由於 CRISPR–Cas9 偶爾會切割與約 20 nt 引導 RNA 局部相似的基因組位置（脫靶切割），預防原則要求研究人員在推出基因編輯農作物或臨床療法前，必須先承擔證明全基因組安全性及可控風險的舉證責任。"
      )
    ],

    keyTerms: [
      {
        term: L("gene mutation", "遺伝子突然変異", "基因突變"),
        def: L("A structural change to the nucleotide base sequence of a gene at the molecular level.", "分子レベルで遺伝子の塩基配列に生じる構造的な変化。", "基因在分子層面發生的核苷酸鹼基序列結構改變。"),
        ahl: false
      },
      {
        term: L("base substitution", "塩基置換", "鹼基置換"),
        def: L("Mutation in which one nucleotide base pair in DNA is replaced by another without changing total DNA length.", "DNA の全長を変えずに1つの塩基対が別の塩基対に置き換わる突然変異。", "DNA 總長度不變，其中一個核苷酸鹼基對被另一種鹼基對取代的突變。"),
        ahl: false
      },
      {
        term: L("insertion", "挿入", "插入"),
        def: L("Gene mutation in which one or more extra nucleotide pairs are added into a DNA sequence.", "DNA 配列の中に1個以上の余分なヌクレオチド対が入り込む突然変異。", "在 DNA 序列中加入一個或多個額外核苷酸對的突變。"),
        ahl: false
      },
      {
        term: L("deletion", "欠失", "缺失"),
        def: L("Gene mutation in which one or more nucleotide pairs are removed from a DNA sequence.", "DNA 配列から1個以上のヌクレオチド対が失われる突然変異。", "從 DNA 序列中移除一個或多個核苷酸對的突變。"),
        ahl: false
      },
      {
        term: L("single-nucleotide polymorphism (SNP)", "一塩基多型 (SNP)", "單核苷酸多態性 (SNP)"),
        def: L("A single-base-pair variation at a specific genomic position occurring across individuals in a population.", "集団内の個体間でゲノムの特定位置にみられる1塩基対の変異。", "族群中個體之間在基因組特定位置出現的單一鹼基對變異。"),
        ahl: false
      },
      {
        term: L("silent mutation", "同義（サイレント）突然変異", "靜默（同義）突變"),
        def: L("Base substitution in a coding region that produces a different codon specifying the same amino acid due to genetic code degeneracy.", "遺伝暗号の縮重により、コドンが変わっても同じアミノ酸を指定し続けるコード領域の塩基置換。", "發生在編碼區的鹼基置換，因遺傳密碼簡併性而仍編碼同一種氨基酸。"),
        ahl: false
      },
      {
        term: L("missense mutation", "ミスセンス突然変異", "錯義突變"),
        def: L("Base substitution that changes a codon so a different amino acid is inserted into the polypeptide (e.g. sickle cell Glu→Val).", "別のアミノ酸を指定するコドンへ変化させる塩基置換（例：鎌状赤血球症の Glu→Val）。", "改變密碼子令多肽插入另一種氨基酸的鹼基置換（如鐮狀細胞貧血 Glu→Val）。"),
        ahl: false
      },
      {
        term: L("nonsense mutation", "ナンセンス突然変異", "無義突變"),
        def: L("Base substitution converting an amino acid codon into a premature stop codon (UAA, UAG or UGA), truncating the polypeptide.", "アミノ酸コドンを早期終止コドン (UAA, UAG, UGA) に変え、ポリペプチドを途中で終わらせる塩基置換。", "將氨基酸密碼子變成提早終止密碼子 (UAA、UAG 或 UGA)，導致多肽截短的鹼基置換。"),
        ahl: false
      },
      {
        term: L("frameshift mutation", "フレームシフト突然変異", "移碼突變"),
        def: L("Insertion or deletion of a number of nucleotides not divisible by 3, altering the reading frame of all downstream codons.", "3の倍数でない塩基の挿入または欠失により、変異点より下流の全コドンの読み枠がずれる突然変異。", "插入或缺失非 3 倍數個核苷酸，導致突變位點下游所有密碼子閱讀框移位的突變。"),
        ahl: false
      },
      {
        term: L("mutagen", "変異原", "誘變劑"),
        def: L("Physical or chemical agent — such as UV light, X-rays, gamma rays, tobacco tar or reactive oxygen species — that increases mutation rate.", "紫外線・X線・ガンマ線・タバコのタール・活性酸素種など、突然変異の発生率を高める物理的・化学的要因。", "提高突變率的物理或化學因子，例如紫外線、X 射線、伽瑪射線、香煙焦油及活性氧。"),
        ahl: false
      },
      {
        term: L("germ-cell mutation", "生殖細胞変異", "生殖細胞突變"),
        def: L("Mutation occurring in gametes or germline cells; heritable by offspring and present in every cell of the next generation.", "配偶子または生殖細胞系列に生じる突然変異。子に受け継がれ、次世代のすべての細胞に存在する。", "發生於配子或生殖系細胞的突變，可遺傳給後代並存在於下一代每個細胞中。"),
        ahl: false
      },
      {
        term: L("somatic mutation", "体細胞変異", "體細胞突變"),
        def: L("Mutation in a non-reproductive body cell; not inherited by offspring but transmitted to mitotic clones, potentially causing cancer.", "体細胞に生じる突然変異。子には遺伝しないが体細胞分裂でクローン細胞に伝わり、がんの原因になることがある。", "發生於非生殖性體細胞的突變，不會遺傳給後代，但透過有絲分裂傳給克隆子細胞並可能引致癌症。"),
        ahl: false
      },
      {
        term: L("gene knockout", "遺伝子ノックアウト", "基因敲除"),
        def: L("Experimental technique disabling a target gene so no functional protein is made, revealing gene function by comparing with wild-type controls.", "標的遺伝子を不活性化して機能的なタンパク質をつくらせず、野生型と比較して正常機能を解明する実験手法。", "刻意使目標基因失活不再產生功能蛋白，並與野生型對照比較以推斷基因功能的技術。"),
        ahl: true
      },
      {
        term: L("CRISPR–Cas9", "CRISPR–Cas9", "CRISPR–Cas9"),
        def: L("Targeted genome-editing system adapted from bacterial viral defence, using a synthetic guide RNA to direct Cas9 endonuclease to cut specific DNA.", "細菌のウイルス防御機構を応用したゲノム編集技術で、合成ガイドRNAがCas9エンドヌクレアーゼを標的DNAへ導き切断させる。", "改編自細菌抗病毒防禦系統的靶向基因組編輯技術，利用合成引導 RNA 引導 Cas9 內切核酸酶切割特定 DNA。"),
        ahl: true
      },
      {
        term: L("guide RNA (gRNA)", "ガイド RNA (gRNA)", "引導 RNA (gRNA)"),
        def: L("Synthetic ~20-nucleotide RNA sequence engineered to base-pair complementarily with a chosen genomic target and direct Cas9 cleavage.", "標的DNA配列と相補的に対合し、Cas9による切断位置を特定するために設計された約20塩基の合成RNA。", "經設計與目標基因組序列互補配對、長約 20 個核苷酸以引導 Cas9 精準切割的合成 RNA。"),
        ahl: true
      },
      {
        term: L("conserved sequence", "保存配列", "保守序列"),
        def: L("DNA or amino acid sequence remaining nearly identical across distantly related species due to purifying selection or low local mutation rates.", "純化選択や低い局所変異率のため、遠縁種間でもほぼ同一に保たれているDNAまたはアミノ酸配列。", "因純化選擇或較低局部突變率而在遠緣物種間維持近乎相同的 DNA 或氨基酸序列。"),
        ahl: true
      }
    ],

    misconceptions: [
      {
        ahl: false,
        wrong: L(
          "Organisms deliberately mutate their genes in order to adapt when exposed to antibiotics, heat, or other stresses.",
          "生物は抗生物質や熱などのストレスにさらされると、適応するために意図的に遺伝子を変異させる。",
          "生物在接觸抗生素或高溫等壓力時，會為了適應環境而刻意令基因突變。"
        ),
        right: L(
          "Mutations occur <strong>randomly</strong> and independently of need. Environmental factors only select pre-existing random variants after they arise.",
          "突然変異は必要とは無関係に<strong>ランダム</strong>に起こります。環境要因は、すでに存在した変異体の生存率を変えるだけです。",
          "突變是<strong>隨機</strong>發生且與生存需要無關的；環境壓力只會在突變出現後對既有變異進行選擇。"
        )
      },
      {
        ahl: false,
        wrong: L(
          "Every base substitution alters at least one amino acid in the resulting protein.",
          "塩基置換が起これば、必ずタンパク質のアミノ酸が少なくとも1つは変わる。",
          "每一次鹼基置換都會改變蛋白質中至少一個氨基酸。"
        ),
        right: L(
          "Because the genetic code is <strong>degenerate</strong>, many coding substitutions are <strong>silent</strong> (specifying the same amino acid), and substitutions in non-coding DNA often cause no phenotypic change.",
          "遺伝暗号には<strong>縮重</strong>があるため多くの塩基置換は<strong>同義（サイレント）変異</strong>になり、非コード領域の置換も多くの場合影響を与えません。",
          "由於遺傳密碼具<strong>簡併性</strong>，許多編碼區置換屬於<strong>靜默突變</strong>（仍編碼同一氨基酸），且非編碼區置換亦往往毫無表型影響。"
        )
      },
      {
        ahl: false,
        wrong: L(
          "Any insertion or deletion of nucleotides always causes a frameshift mutation.",
          "ヌクレオチドの挿入や欠失が起これば、何個であっても必ずフレームシフトが起こる。",
          "不論插入或缺失多少個核苷酸，都必定引起移碼突變。"
        ),
        right: L(
          "Only insertions or deletions of a number of bases <strong>not divisible by 3</strong> shift the reading frame; adding or deleting 3 bases (or 6, 9…) inserts or removes whole amino acids in-frame.",
          "読み枠がずれるのは <strong>3 の倍数でない個数</strong>の挿入・欠失に限られます。3・6・9 塩基の増減では下流の読み枠はずれません。",
          "只有插入或缺失<strong>非 3 倍數</strong>個鹼基才會改變閱讀框；增減 3、6 或 9 個鹼基只會框內增減整個氨基酸，不移位。"
        )
      },
      {
        ahl: false,
        wrong: L(
          "Skin mutations caused by UV sunburn or lung mutations from smoking are inherited by a person's children.",
          "日焼けの紫外線による皮膚の変異や喫煙による肺細胞の変異は、子どもに遺伝する。",
          "紫外線曬傷引起的皮膚突變或吸煙引起的肺細胞突變會遺傳給下一代。"
        ),
        right: L(
          "Skin and lung cells are <strong>somatic cells</strong>, so mutations in them stay in that individual and are <strong>not inherited</strong>. Only <strong>germ-cell</strong> mutations enter gametes and pass to offspring.",
          "皮膚や肺は<strong>体細胞</strong>であるため、その変異は子孫に<strong>遺伝しません</strong>。次世代に伝わるのは<strong>生殖細胞</strong>の変異だけです。",
          "皮膚與肺部細胞屬於<strong>體細胞</strong>，其突變留在個體內並<strong>不會遺傳</strong>；只有<strong>生殖細胞</strong>突變能進入配子傳給子女。"
        )
      },
      {
        ahl: true,
        wrong: L(
          "Cas9 locates the target gene sequence on its own by recognising the protein product.",
          "Cas9 酵素は標的タンパク質を認識することで、自力で標的遺伝子の位置を見つけ出す。",
          "Cas9 酶能自行辨認蛋白質產物而找到目標基因位置。"
        ),
        right: L(
          "Cas9 has no sequence specificity alone; it relies on complementary base pairing between the engineered <strong>~20-nucleotide guide RNA</strong> and the target DNA strand.",
          "Cas9 単独では配列を識別できず、設計された<strong>約 20 塩基のガイド RNA</strong> と標的 DNA 鎖との相補的塩基対合によって位置が決まります。",
          "Cas9 本身沒有序列專一性，必須依靠工程化設計的<strong>約 20 個核苷酸引導 RNA</strong> 與目標 DNA 鏈互補配對來定位。"
        )
      },
      {
        ahl: true,
        wrong: L(
          "Highly conserved sequences like histone genes never undergo mutations.",
          "ヒストン遺伝子のような高度保存配列では、突然変異自体が一切起こらない。",
          "高度保守序列（例如組蛋白基因）永遠不會發生任何突變。"
        ),
        right: L(
          "Mutations can still arise randomly in conserved genes, but either <strong>purifying natural selection</strong> swiftly eliminates deleterious variants, or local repair/chromatin structure slows the local mutation rate.",
          "保存遺伝子でもランダムな変異は生じますが、<strong>純化選択</strong>が不利な変異体を速やかに排除するか、局所的な修復や構造によって変異率が低く保たれています。",
          "保守基因仍會隨機發生突變，但有害變異體迅速被<strong>純化自然選擇</strong>淘汰，或該處染色質結構與修復機制令局部突變率較低。"
        )
      }
    ],

    beyondSyllabus: [
      L(
        "Molecular enzyme pathways of DNA repair such as <strong>nucleotide excision repair (NER)</strong>, <strong>base excision repair (BER)</strong>, and mismatch repair (MMR) complexes.",
        "ヌクレオチド除去修復 (NER)・塩基除去修復 (BER)・ミスマッチ修復 (MMR) などの修復酵素経路の詳細。",
        "DNA 修復的分子途徑細節，例如核苷酸切除修復 (NER)、鹼基切除修復 (BER) 及錯配修復 (MMR) 複合體。"
      ),
      L(
        "Detailed repair protein complexes for <strong>non-homologous end joining (NHEJ, e.g. Ku70/80)</strong> versus <strong>homology-directed repair (HDR, e.g. RAD51)</strong> after Cas9 cleavage.",
        "Cas9 切断後の非相同末端結合 (NHEJ：Ku70/80 など) と相同組換え修復 (HDR：RAD51 など) のタンパク質複合体名。",
        "Cas9 切割後非同源末端連接 (NHEJ) 與同源導向修復 (HDR) 的詳細修復蛋白複合體名稱。"
      ),
      L(
        "Specific <strong>PAM sequence</strong> chemistry (such as 5′-NGG-3′ recognition for <em>Streptococcus pyogenes</em> Cas9) beyond understanding gRNA target recognition.",
        "<em>S. pyogenes</em> Cas9 における PAM 配列 (5′-NGG-3′) の分子認識の詳細。",
        "特定 PAM 序列（例如 5′-NGG-3′）的分子識別化學細節。"
      ),
      L(
        "Modified CRISPR derivatives such as <strong>base editors</strong> (deaminase fusions) and <strong>prime editing</strong> (pegRNA + reverse transcriptase).",
        "塩基編集 (base editing) やプライム編集 (prime editing) などの派生型 CRISPR 技術の機構。",
        "鹼基編輯器及先導編輯 (prime editing) 等衍生 CRISPR 技術的工程細節。"
      ),
      L(
        "Large-scale <strong>chromosomal mutations</strong> (translocations, inversions, ring chromosomes) beyond gene-level substitution, insertion and deletion.",
        "転座・逆位などの大規模な染色体構造異常の詳細（本トピックは遺伝子レベルの置換・挿入・欠失を扱います）。",
        "基因層面（置換、插入、缺失）以外的大規模染色體結構變異（如易位與倒位）。"
      )
    ],

    links: [
      {
        to: "A4.1",
        why: L(
          "Conserved sequence differences (like cytochrome c or rRNA) provide molecular clocks and evidence for evolutionary divergence across clades.",
          "シトクロム c や rRNA などの保存配列におけるわずかな差異は、進化の系統樹や分岐年代を推定する証拠になる。",
          "細胞色素 c 或 rRNA 等保守序列之間的微小差異，為演化分支與親緣關係提供分子證據。"
        )
      },
      {
        to: "D1.1",
        why: L(
          "Proofreading by DNA polymerase III removes most replication errors, while rare escaped mismatches become permanent gene mutations.",
          "DNA ポリメラーゼ III の校正がほとんどの複製ミスを除く一方、逃れた誤りが恒久的な遺伝子突然変異となる。",
          "DNA 聚合酶 III 的校對機制能清除大多數複製錯誤，而極少數漏網錯配則成為永久的基因突變。"
        )
      },
      {
        to: "D1.2",
        why: L(
          "Genetic code degeneracy explains silent mutations, while sickle cell anaemia exemplifies a missense substitution altering protein quaternary assembly.",
          "遺伝暗号の縮重が同義変異を説明し、鎌状赤血球症がミスセンス変異によるタンパク質凝集の代表例となる。",
          "遺傳密碼簡併性解釋靜默突變，而鐮狀細胞貧血則是錯義置換改變蛋白質組裝的經典例證。"
        )
      },
      {
        to: "D2.1",
        why: L(
          "Somatic mutations accumulating in proto-oncogenes and tumour suppressor genes disrupt cell-cycle checkpoints and trigger tumour formation.",
          "体細胞の原がん遺伝子やがん抑制遺伝子に変異が蓄積すると細胞周期チェックポイントが破綻し、腫瘍が生じる。",
          "體細胞內原癌基因與抑癌基因累積突變會破壞細胞週期檢查點，進而誘發腫瘤。"
        )
      },
      {
        to: "D4.1",
        why: L(
          "Random mutations create the brand-new alleles upon which natural selection and purifying selection act over generations.",
          "ランダムな突然変異が新しい対立遺伝子をつくり出し、それに対して自然選択や純化選択が世代を超えて働く。",
          "隨機突變創造全新等位基因，讓自然選擇與純化選擇得以在世代之間發揮作用。"
        )
      }
    ],

    questions: [
      /* q01: SL MCQ diff 1 */
      {
        id: "d1-3-q01", type: "mcq", ahl: false, difficulty: 1, ref: "D1.3.1–2", paper: "1A",
        stem: L(
          "Which type of gene mutation changes a single codon so that it specifies a premature stop signal, shortening the resulting polypeptide?",
          "1つのコドンを早期終止信号に変え、翻訳されるポリペプチド鎖を短くする遺伝子突然変異はどれか。",
          "哪種基因突變會將單一個密碼子改為提早終止訊號，從而縮短翻譯出的多肽鏈？"
        ),
        options: [
          L("Silent (same-sense) substitution", "同義（サイレント）置換", "靜默（同義）置換"),
          L("Missense substitution", "ミスセンス置換", "錯義置換"),
          L("Nonsense substitution", "ナンセンス置換", "無義置換"),
          L("In-frame 3-base insertion", "インフレームの3塩基挿入", "框內 3 鹼基插入")
        ],
        answer: 2,
        explanation: L(
          "C is correct: a nonsense mutation replaces an amino-acid codon with a stop codon (UAA, UAG, or UGA), causing premature termination of translation. A leaves the amino acid unchanged; B inserts a different amino acid; D adds one extra amino acid without necessarily truncating.",
          "C が正解です。ナンセンス変異はアミノ酸コドンを終止コドン (UAA, UAG, UGA) に変えるため翻訳が途中で止まります。A はアミノ酸不変、B は別のアミノ酸への置換、D は読み枠を変えずアミノ酸1個を追加する変異です。",
          "C 正確：無義突變把氨基酸密碼子變成終止密碼子（UAA、UAG 或 UGA），令翻譯提早中止。A 不改變氨基酸；B 換入另一種氨基酸；D 只增加一個氨基酸而不一定截短。"
        )
      },

      /* q02: SL MCQ diff 1 */
      {
        id: "d1-3-q02", type: "mcq", ahl: false, difficulty: 1, ref: "D1.3.3", paper: "1A",
        stem: L(
          "Which DNA mutation inside the middle of a protein-coding DNA sequence will cause a frameshift affecting every downstream codon?",
          "タンパク質をコードする DNA 配列の中央で起こったとき、下流のすべてのコドンに影響するフレームシフトを引き起こす DNA 変異はどれか。",
          "發生在編碼蛋白質的 DNA 序列中段的哪項突變會引發影響下游所有密碼子的移碼？"
        ),
        options: [
          L("Substitution of C for T at position 3 of a codon", "コドン3番目の T から C への置換", "密碼子第 3 位 T 置換成 C"),
          L("Deletion of 3 consecutive nucleotides", "連続する3ヌクレオチドの欠失", "連續缺失 3 個核苷酸"),
          L("Insertion of 2 consecutive nucleotides", "連続する2ヌクレオチドの挿入", "連續插入 2 個核苷酸"),
          L("Insertion of 6 nucleotides inside non-coding intergenic DNA", "遺伝子間の非コード DNA への6ヌクレオチドの挿入", "在非編碼基因間 DNA 插入 6 個核苷酸")
        ],
        answer: 2,
        explanation: L(
          "C is correct: inserting 2 nucleotides (not divisible by 3) inside a protein-coding sequence shifts the triplet reading frame for all codons downstream. A is a single substitution (no shift); B deletes an exact multiple of 3 bases (no shift downstream); D is in non-coding DNA and divisible by 3.",
          "C が正解です。3の倍数でない 2ヌクレオチドをコード配列内に挿入すると、下流のすべてのコドンの読み枠がずれます。A は置換、B は 3の倍数の欠失で読み枠がずれず、D は非コード領域かつ 3の倍数です。",
          "C 正確：在編碼序列內插入 2 個核苷酸（非 3 的倍數）會令下游所有密碼子的閱讀框移位。A 為單鹼基置換（不移位）；B 缺失 3 的倍數（下游閱讀框不移位）；D 位於非編碼區且為 3 的倍數。"
        )
      },

      /* q03: SL MULTI diff 2 */
      {
        id: "d1-3-q03", type: "multi", ahl: false, difficulty: 2, ref: "D1.3.4–7", paper: "1A",
        stem: L(
          "Which statements accurately describe causes, randomness and inheritance of gene mutations? Select all that apply.",
          "遺伝子突然変異の原因・ランダム性・遺伝について正しい記述をすべて選べ。",
          "下列哪些陳述準確描述基因突變的成因、隨機性及遺傳？(選出所有適用者)"
        ),
        options: [
          L("Mutagens such as UV radiation, X-rays and chemicals in tobacco tar increase mutation rates by damaging DNA.", "紫外線・X線・タバコのタール中の化学物質などの変異原は、DNA を損傷させて突然変異率を高める。", "紫外線、X 射線及香煙焦油中的化學物等誘變劑會損傷 DNA 並提高突變率。"),
          L("Mutations occur randomly, with no natural mechanism allowing organisms to produce beneficial mutations on demand.", "突然変異はランダムに起こり、環境に応じて有利な変異を意図的につくる自然な仕組みは存在しない。", "突變隨機發生，生物並無自然機制能因應需求刻意產生有利突變。"),
          L("A somatic mutation in a sun-damaged skin cell is passed into gametes and inherited by all offspring.", "日焼けで傷ついた皮膚の体細胞変異は配偶子に入り、すべての子どもに受け継がれる。", "曬傷皮膚細胞中的體細胞突變會進入配子並遺傳給所有後代。"),
          L("Mutation is the original source of new alleles in populations, though most mutations are neutral or harmful.", "ほとんどの変異は中立か有害であるが、集団に新しい対立遺伝子を生み出す根源は突然変異である。", "雖然大多數突變屬中性或有害，但突變是族群中新等位基因的原始來源。")
        ],
        answer: [0, 1, 3],
        explanation: L(
          "A, B and D are correct (D1.3.4, D1.3.5, D1.3.7). C is false because somatic mutations are restricted to mitotic clones in one individual and cannot be inherited by offspring; only germ-cell mutations are heritable.",
          "A・B・D が正解です。C は誤りで、皮膚などの体細胞変異は本人の体細胞クローンに限られ、子どもへは遺伝しません（子孫に伝わるのは生殖細胞変異のみ）。",
          "A、B 和 D 正確。C 錯誤，因為皮膚等體細胞突變只局限於該個體的有絲分裂克隆細胞中，不會遺傳給後代；只有生殖細胞突變可以遺傳。"
        )
      },

      /* q04: SL MATCH diff 1 */
      {
        id: "d1-3-q04", type: "match", ahl: false, difficulty: 1, ref: "D1.3.2–3, D1.3.6", paper: "1A",
        stem: L(
          "Match each mutation term with its correct definition or consequence.",
          "突然変異に関する各用語を、正しい定義または結果と組み合わせよ。",
          "將每個突變術語與其正確定義或後果配對。"
        ),
        pairs: [
          {
            left: L("Silent mutation", "同義（サイレント）変異", "靜默突變"),
            right: L("Base change leaving the amino acid sequence identical", "塩基が変わってもアミノ酸配列が同じままになる変異", "鹼基改變但氨基酸序列維持完全相同")
          },
          {
            left: L("Nonsense mutation", "ナンセンス変異", "無義突變"),
            right: L("Base change creating an early stop codon", "早期終止コドンをつくり出す塩基置換", "產生提早終止密碼子的鹼基置換")
          },
          {
            left: L("Frameshift mutation", "フレームシフト変異", "移碼突變"),
            right: L("Non-3n insertion/deletion altering all downstream codons", "3の倍数でない挿入・欠失により下流の全コドンがずれる変異", "非 3 倍數插入或缺失導致下游所有密碼子移位")
          },
          {
            left: L("Germ-cell mutation", "生殖細胞変異", "生殖細胞突變"),
            right: L("Heritable mutation present in gametes and passed to offspring", "配偶子に生じ、次世代のすべての細胞へ受け継がれる変異", "發生在配子並可遺傳給下一代的突變")
          }
        ],
        explanation: L(
          "Silent mutations preserve amino acid identity via degeneracy; nonsense mutations create premature stop codons; frameshifts alter downstream reading frames; germ-cell mutations are inherited by offspring.",
          "同義変異はアミノ酸不変、ナンセンス変異は早期終止、フレームシフトは下流の読み枠ずれ、生殖細胞変異は子への遺伝にそれぞれ対応します。",
          "靜默突變不改變氨基酸；無義突變產生提早終止密碼子；移碼突變改變下游閱讀框；生殖細胞突變可遺傳給後代。"
        )
      },

      /* q05: SL ORDER diff 2 */
      {
        id: "d1-3-q05", type: "order", ahl: false, difficulty: 2, ref: "D1.3.4–6", paper: "1A",
        stem: L(
          "Arrange the events showing how exposure to a chemical mutagen can lead to a heritable genetic variation in a future generation.",
          "化学変異原への曝露が次世代の遺伝的変異へとつながる一連の流れを、正しい順に並べよ。",
          "將化學誘變劑暴露如何導致下一代出現可遺傳變異的過程按先後次序排列。"
        ),
        items: [
          L("A chemical mutagen enters a dividing germline cell and damages a DNA base prior to S-phase replication.", "化学変異原が分裂中の生殖細胞に入り、S期複製の前に DNA 塩基を損傷させる。", "化學誘變劑進入正在分裂的生殖系細胞，並在 S 期複製前損傷 DNA 鹼基。"),
          L("During DNA replication, DNA polymerase mispairs the damaged base and proofreading fails to correct it.", "DNA複製の際、DNAポリメラーゼが損傷塩基と誤った塩基を対合させ、校正でも修復されずに残る。", "在 DNA 複製期間，DNA 聚合酶將受損鹼基錯配，且校對未能修正錯誤。"),
          L("Meiosis distributes the mutated chromosome into a haploid gamete carrying a new allele.", "減数分裂によって変異した染色体が半数体の配偶子に分配され、新しい対立遺伝子を含む配偶子ができる。", "減數分裂把帶突變的染色體分配到含有新等位基因的單倍體配子中。"),
          L("Fertilisation produces a diploid zygote and offspring carrying the mutation in every somatic and germ cell.", "受精により二倍体の接合子が形成され、すべての細胞にその変異を受け継いだ子孫が生まれる。", "受精形成二倍體受精卵，誕生的後代每個體細胞與生殖細胞均帶有該突變。")
        ],
        explanation: L(
          "Only when a mutagen damages DNA in a germline cell, escapes repair/proofreading into a replicated chromosome, enters a gamete during meiosis, and participates in fertilisation does a mutation become heritable in offspring.",
          "変異原が生殖細胞の DNA を傷つけ、修復・校正を免れて複製後に固定され、減数分裂で配偶子に入り受精して初めて、次世代へ受け継がれる遺伝的変異となります。",
          "只有當誘變劑在生殖系細胞中損傷 DNA、逃過修復與校對、經減數分裂進入配子並參與受精，該突變才會成為後代可遺傳的變異。"
        )
      },

      /* q06: SL MCQ diff 2 */
      {
        id: "d1-3-q06", type: "mcq", ahl: false, difficulty: 2, ref: "D1.3.5, D1.3.7", paper: "1A",
        stem: L(
          "A bacterial culture is exposed to a low dose of an antibiotic, and several days later a resistant colony grows on the agar plate. What is the scientifically accurate explanation?",
          "細菌の培養液を低濃度の抗生物質にさらしたところ、数日後に寒天培地上に耐性コロニーが増殖した。科学的に正しい説明はどれか。",
          "把細菌培養物暴露在低劑量抗生素中，幾天後瓊脂平板上長出抗藥性菌落。下列哪項是科學上準確的解釋？"
        ),
        options: [
          L("The antibiotic caused the bacteria to deliberately mutate their target gene so they could survive.", "抗生物質が刺激となり、生き残るために細菌が標的遺伝子を意図的に変異させた。", "抗生素促使細菌為了生存而刻意令目標基因突變。"),
          L("Random mutations occurring before exposure had already produced resistant alleles in a few cells, which survived and divided.", "曝露前からランダムに起きていた突然変異によって耐性対立遺伝子をもっていた少数の細胞が生き残り、増殖した。", "暴露前早已隨機發生的突變已令少數細胞帶有抗藥等位基因，這些細胞存活並繁殖。"),
          L("All mutations caused by antibiotics are beneficial and occur exclusively in resistance genes.", "抗生物質によって引き起こされる変異はすべて有益であり、耐性遺伝子だけに起こる。", "抗生素引起的突變全屬有利，且只發生在抗藥基因上。"),
          L("Bacteria copied the antibiotic's structure into mRNA to build a protective enzyme.", "細菌は抗生物質の構造を mRNA に転写して防御酵素を合成した。", "細菌把抗生素結構抄寫成 mRNA 以合成保護性酶。")
        ],
        answer: 1,
        explanation: L(
          "B is correct: mutations arise randomly and independently of environmental need; pre-existing resistant mutants simply have higher survival and reproductive success once the antibiotic is present. A falsely implies directed adaptive mutation.",
          "B が正解です。突然変異は環境の必要とは無関係にランダムに生じるため、抗生物質添加前から偶然存在した耐性変異体が選択されて増殖したのです。A は目的志向の変異という誤りです。",
          "B 正確：突變隨機發生且與環境需要無關；原本已隨機存在的抗藥突變體在抗生素存在時具有較高存活與繁殖機會。A 錯誤暗示生物能定向適應性突變。"
        )
      },

      /* q07: SL SHORT Paper 1B DATA TABLE MUTATION SEQUENCE diff 3 */
      {
        id: "d1-3-q07", type: "short", ahl: false, difficulty: 3, ref: "D1.3.1–3", paper: "1B",
        commandTerm: "Deduce", marks: 5,
        data: L(
          "<p>A student analysed five mRNA sequences from the same short gene (Wild type and Mutants 1–4). Relevant mRNA codons: <code>AUG</code> = Met, <code>CCA</code>/<code>CCC</code> = Pro, <code>GAU</code> = Asp, <code>GAA</code> = Glu, <code>UGG</code> = Trp, <code>GUG</code>/<code>GUA</code> = Val, <code>UAA</code>/<code>UGA</code> = STOP.</p>" +
          "<table><tr><th>Variant</th><th>mRNA sequence (5′ → 3′)</th></tr>" +
          "<tr><td><strong>Wild type</strong></td><td><code>AUG CCA GAU UGG UAA</code></td></tr>" +
          "<tr><td><strong>Mutant 1</strong></td><td><code>AUG CCC GAU UGG UAA</code></td></tr>" +
          "<tr><td><strong>Mutant 2</strong></td><td><code>AUG CCA GAA UGG UAA</code></td></tr>" +
          "<tr><td><strong>Mutant 3</strong></td><td><code>AUG CCA GAU UGA UAA</code></td></tr>" +
          "<tr><td><strong>Mutant 4</strong></td><td><code>AUG CCA GAU GUG GUA A...</code></td></tr></table>",
          "<p>ある生徒が同じ短い遺伝子の5種類の mRNA 配列（野生型と変異型 1〜4）を比較した。関連コドン：<code>AUG</code> = Met, <code>CCA</code>/<code>CCC</code> = Pro, <code>GAU</code> = Asp, <code>GAA</code> = Glu, <code>UGG</code> = Trp, <code>GUG</code>/<code>GUA</code> = Val, <code>UAA</code>/<code>UGA</code> = 終止。</p>" +
          "<table><tr><th>配列</th><th>mRNA 配列 (5′ → 3′)</th></tr>" +
          "<tr><td><strong>野生型</strong></td><td><code>AUG CCA GAU UGG UAA</code></td></tr>" +
          "<tr><td><strong>変異型 1</strong></td><td><code>AUG CCC GAU UGG UAA</code></td></tr>" +
          "<tr><td><strong>変異型 2</strong></td><td><code>AUG CCA GAA UGG UAA</code></td></tr>" +
          "<tr><td><strong>変異型 3</strong></td><td><code>AUG CCA GAU UGA UAA</code></td></tr>" +
          "<tr><td><strong>変異型 4</strong></td><td><code>AUG CCA GAU GUG GUA A...</code></td></tr></table>",
          "<p>一名學生比較同一短基因的五個 mRNA 序列（野生型及突變體 1–4）。相關 mRNA 密碼子：<code>AUG</code> = Met、<code>CCA</code>/<code>CCC</code> = Pro、<code>GAU</code> = Asp、<code>GAA</code> = Glu、<code>UGG</code> = Trp、<code>GUG</code>/<code>GUA</code> = Val、<code>UAA</code>/<code>UGA</code> = 終止。</p>" +
          "<table><tr><th>變異體</th><th>mRNA 序列 (5′ → 3′)</th></tr>" +
          "<tr><td><strong>野生型</strong></td><td><code>AUG CCA GAU UGG UAA</code></td></tr>" +
          "<tr><td><strong>突變體 1</strong></td><td><code>AUG CCC GAU UGG UAA</code></td></tr>" +
          "<tr><td><strong>突變體 2</strong></td><td><code>AUG CCA GAA UGG UAA</code></td></tr>" +
          "<tr><td><strong>突變體 3</strong></td><td><code>AUG CCA GAU UGA UAA</code></td></tr>" +
          "<tr><td><strong>突變體 4</strong></td><td><code>AUG CCA GAU GUG GUA A...</code></td></tr></table>"
        ),
        stem: L(
          "(a) State the amino acid sequence translated from the Wild-type mRNA. [1] (b) Identify and explain the molecular mutation type and effect on the polypeptide for each of Mutants 1, 2, 3 and 4. [4]",
          "(a) 野生型 mRNA から翻訳されるアミノ酸配列を述べよ。[1] (b) 変異型 1・2・3・4 それぞれの分子レベルの変異の種類とポリペプチドへの影響を特定し説明せよ。[4]",
          "(a) 寫出野生型 mRNA 翻譯出的氨基酸序列。[1] (b) 指出並解釋突變體 1、2、3 及 4 的分子突變類型及其對多肽的影響。[4]"
        ),
        markscheme: [
          L("Wild type: Met – Pro – Asp – Trp", "野生型：Met – Pro – Asp – Trp", "野生型：Met – Pro – Asp – Trp"),
          L("Mutant 1: silent substitution (CCA→CCC still codes for Pro due to code degeneracy; polypeptide unchanged)", "変異型 1：同義（サイレント）置換（縮重により CCA→CCC も Pro のままでポリペプチド不変）", "突變體 1：靜默置換（因密碼子簡併性，CCA→CCC 仍編碼 Pro，多肽不變）"),
          L("Mutant 2: missense substitution (GAU→GAA replaces Asp with Glu, 1 amino acid altered)", "変異型 2：ミスセンス置換（GAU→GAA により Asp が Glu に置換、アミノ酸1個変化）", "突變體 2：錯義置換（GAU→GAA 把 Asp 換成 Glu，改變 1 個氨基酸）"),
          L("Mutant 3: nonsense substitution (UGG→UGA creates a premature stop codon, truncating the polypeptide to Met–Pro–Asp)", "変異型 3：ナンセンス置換（UGG→UGA で早期終止コドンが生じ、Met–Pro–Asp で短縮）", "突變體 3：無義置換（UGG→UGA 變成提早終止密碼子，使多肽截短成 Met–Pro–Asp）"),
          L("Mutant 4: 1-base insertion (G inserted before UGG) causing a frameshift (Trp replaced by Val–Val… and reading past the normal UAA stop codon)", "変異型 4：1塩基挿入（UGG の前に G が挿入）によるフレームシフト（Trp 以降が Val–Val… にずれ、元の UAA 終止コドンも読み飛ばされる）", "突變體 4：單鹼基插入（UGG 前插入 G）引致移碼突變（Trp 以後變成 Val–Val… 並越過原 UAA 終止密碼子）")
        ],
        modelAnswer: L(
          "(a) Wild type translates to Met – Pro – Asp – Trp. (b) Mutant 1 is a silent substitution (CCA→CCC still codes for Pro, leaving the polypeptide unchanged). Mutant 2 is a missense substitution (GAU→GAA changes Asp to Glu at position 3). Mutant 3 is a nonsense substitution (UGG→UGA introduces a premature stop codon, producing a truncated Met–Pro–Asp chain). Mutant 4 has a single G inserted before UGG, causing a frameshift mutation that alters every downstream codon (Trp becomes Val–Val and eliminates the original UAA stop signal).",
          "(a) 野生型のアミノ酸配列は Met – Pro – Asp – Trp。(b) 変異型 1 は同義置換（CCA→CCC でも Pro を指定するため変化なし）。変異型 2 はミスセンス置換（GAU→GAA で 3番目が Asp から Glu に変わる）。変異型 3 はナンセンス置換（UGG→UGA で早期終止コドンができ、Met–Pro–Asp で切断される）。変異型 4 は UGG の前に G が1つ挿入されたフレームシフト変異であり、下流の全コドンがずれて Val–Val… に変わり、元の UAA 終止コドンも失われる。",
          "(a) 野生型翻譯為 Met – Pro – Asp – Trp。(b) 突變體 1 為靜默置換（CCA→CCC 仍編碼 Pro，多肽不變）。突變體 2 為錯義置換（GAU→GAA 使第 3 位 Asp 變為 Glu）。突變體 3 為無義置換（UGG→UGA 產生提早終止密碼子，截短成 Met – Pro – Asp）。突變體 4 在 UGG 前插入了一個 G，引致移碼突變並改變下游所有密碼子（變成 Val–Val… 且破壞原本的 UAA 終止密碼子）。"
        )
      },

      /* q08: SL SHORT Paper 2 GERM VS SOMATIC diff 2 */
      {
        id: "d1-3-q08", type: "short", ahl: false, difficulty: 2, ref: "D1.3.6", paper: "2",
        commandTerm: "Distinguish", marks: 3,
        stem: L(
          "Distinguish between the biological consequences of a mutation in a germ cell and a mutation in a somatic cell.",
          "生殖細胞で起こった突然変異と体細胞で起こった突然変異の生物学的結果の違いを区別せよ。",
          "區分生殖細胞突變與體細胞突變在生物學後果上的差異。"
        ),
        markscheme: [
          L("A germ-cell mutation occurs in gametes / cells producing gametes and can be inherited by offspring (present in every cell of the next generation)", "生殖細胞変異は配偶子や生殖細胞系列で起こり、子孫に遺伝する（次世代のすべての細胞に受け継がれる）", "生殖細胞突變發生在配子或生殖系細胞中，可遺傳給後代（並出現於下一代每個細胞中）"),
          L("A somatic-cell mutation occurs in non-reproductive body cells and is not inherited by offspring", "体細胞変異は生殖に関わらない体細胞で起こり、子孫には遺伝しない", "體細胞突變發生在非生殖性體細胞中，不會遺傳給後代"),
          L("Somatic mutations pass only to daughter cells by mitosis within the affected individual and may cause tissue dysfunction or cancer", "体細胞変異はその個体の体細胞分裂でクローン細胞にのみ伝わり、組織異常やがんの原因になりうる", "體細胞突變只藉有絲分裂傳給該個體的克隆子細胞，可能引起組織功能失常或癌症")
        ],
        modelAnswer: L(
          "A germ-cell mutation arises in gametes or germline precursor cells, so if fertilised it is inherited by offspring and copied into every cell of the next generation, creating heritable disorders or evolutionary variation. By contrast, a somatic-cell mutation arises in body cells (such as skin or colon cells), cannot enter gametes or be inherited, and spreads only through mitotic clones within that individual where it may disrupt cell division and cause cancer.",
          "生殖細胞変異は配偶子やその前駆細胞に生じるため、受精すると子に受け継がれて次世代の全細胞に存在し、遺伝病や進化的変異をもたらす。一方、体細胞変異は皮膚や大腸などの体細胞で起こるため配偶子には入らず子へは遺伝せず、個体内の体細胞分裂によるクローン細胞にのみ広がり、細胞分裂の異常からがんを引き起こすことがある。",
          "生殖細胞突變發生在配子或生殖系前體細胞，受精後可遺傳給後代並出現在下一代每個細胞，產生遺傳病或演化變異。相反，體細胞突變發生在身體細胞（如皮膚或結腸細胞），不能進入配子故不會遺傳，只透過有絲分裂在該個體內部的克隆細胞間傳遞，並可能干擾細胞分裂引致癌症。"
        )
      },

      /* q09: SL SHORT Paper 1B DATA TABLE MUTAGENS diff 3 */
      {
        id: "d1-3-q09", type: "short", ahl: false, difficulty: 3, ref: "D1.3.4–5", paper: "1B",
        commandTerm: "Analyse", marks: 4,
        data: L(
          "<p>Microbiologists exposed identical cultures of a bacterium to four treatments for 30 minutes and measured the frequency of colonies with mutations across two unrelated genes (Gene X and Gene Y) using replica plating (illustrative data).</p>" +
          "<table><tr><th>Treatment</th><th>Gene X mutants per 10<sup>8</sup> cells</th><th>Gene Y mutants per 10<sup>8</sup> cells</th></tr>" +
          "<tr><td><strong>Control (dark, buffer)</strong></td><td>1.2</td><td>1.4</td></tr>" +
          "<tr><td><strong>UV light (low dose)</strong></td><td>18.5</td><td>19.2</td></tr>" +
          "<tr><td><strong>UV light (high dose)</strong></td><td>64.0</td><td>61.8</td></tr>" +
          "<tr><td><strong>Chemical mutagen (benzene)</strong></td><td>42.5</td><td>44.1</td></tr></table>",
          "<p>微生物学者が同一の細菌培養液を 4 つの処理に 30 分間さらし、無関係な 2 つの遺伝子（遺伝子 X と遺伝子 Y）における突然変異コロニーの頻度を測定した（説明用データ）。</p>" +
          "<table><tr><th>処理</th><th>10<sup>8</sup> 細胞あたりの遺伝子 X 変異数</th><th>10<sup>8</sup> 細胞あたりの遺伝子 Y 変異数</th></tr>" +
          "<tr><td><strong>対照 (暗所・緩衝液)</strong></td><td>1.2</td><td>1.4</td></tr>" +
          "<tr><td><strong>紫外線 (低線量)</strong></td><td>18.5</td><td>19.2</td></tr>" +
          "<tr><td><strong>紫外線 (高線量)</strong></td><td>64.0</td><td>61.8</td></tr>" +
          "<tr><td><strong>化学変異原 (ベンゼン)</strong></td><td>42.5</td><td>44.1</td></tr></table>",
          "<p>微生物學家把相同的細菌培養物暴露在四種處理下 30 分鐘，並量度兩個無關基因（基因 X 及基因 Y）的突變菌落頻率（示意數據）。</p>" +
          "<table><tr><th>處理組</th><th>每 10<sup>8</sup> 個細胞基因 X 突變數</th><th>每 10<sup>8</sup> 個細胞基因 Y 突變數</th></tr>" +
          "<tr><td><strong>對照組（黑暗、緩衝液）</strong></td><td>1.2</td><td>1.4</td></tr>" +
          "<tr><td><strong>低劑量紫外線</strong></td><td>18.5</td><td>19.2</td></tr>" +
          "<tr><td><strong>高劑量紫外線</strong></td><td>64.0</td><td>61.8</td></tr>" +
          "<tr><td><strong>化學誘變劑（苯）</strong></td><td>42.5</td><td>44.1</td></tr></table>"
        ),
        stem: L(
          "(a) Describe the effect of UV light dose and benzene on mutation frequency, citing data. [2] (b) Explain what the similar increase in both Gene X and Gene Y demonstrates about the randomness of mutation and why mutations still occur in the control group. [2]",
          "(a) 紫外線線量とベンゼンが突然変異頻度に与える影響を、数値を挙げて述べよ。[2] (b) 遺伝子 X と遺伝子 Y の両方で同様に頻度が増えたことが突然変異のランダム性について何を示しているか、また対照群でも変異が起こる理由を説明せよ。[2]",
          "(a) 引用數據描述紫外線劑量及苯對突變頻率的影響。[2] (b) 解釋基因 X 與基因 Y 同樣上升的現象如何反映突變的隨機性，並解釋為何對照組仍會出現突變。[2]"
        ),
        markscheme: [
          L("Both UV light and benzene markedly raise mutation frequency above the control (1.2–1.4 per 10<sup>8</sup> cells vs 42.5–44.1 with benzene)", "紫外線とベンゼンのどちらも対照群（1.2〜1.4）より変異頻度を大幅に上げる（ベンゼンで 42.5〜44.1 / 10<sup>8</sup> 細胞）", "紫外線與苯均顯著提高突變頻率（對照為每 10<sup>8</sup> 細胞 1.2–1.4，苯處理升至 42.5–44.1）"),
          L("Higher UV dose causes a larger increase (from ~18.5–19.2 at low dose to ~61.8–64.0 per 10<sup>8</sup> cells at high dose)", "紫外線線量が高いほど増加幅が大きい（低線量の約 18.5–19.2 から高線量の約 61.8–64.0 / 10<sup>8</sup> 細胞へ）", "紫外線劑量越高增幅越大（低劑量約 18.5–19.2 升至高劑量約 61.8–64.0）"),
          L("Similar rises across unrelated genes show mutagens act randomly across the genome rather than targeting a specific gene", "無関係な両遺伝子で同様に増加したことは、変異原が特定の遺伝子を狙うのではなくゲノム全体にランダムに作用することを示す", "兩個無關基因出現相若升幅，顯示誘變劑隨機作用於整個基因組而非瞄準單一特定基因"),
          L("Control mutations arise from spontaneous errors during DNA replication or repair", "対照群の変異は DNA 複製や修復の際に生じる偶発的なエラーに由来する", "對照組突變源於 DNA 複製或修復期間的自發性錯誤")
        ],
        modelAnswer: L(
          "(a) Compared with the control (1.2–1.4 mutants per 10<sup>8</sup> cells), both mutagens strongly increase mutation frequency: benzene raises it to 42.5–44.1, low UV to 18.5–19.2, and high UV to 61.8–64.0 mutants per 10<sup>8</sup> cells, showing a dose-dependent increase with UV. (b) Both unrelated genes increase almost identically under each mutagen, confirming that mutations happen randomly anywhere in the genome rather than targeting a needed gene. Mutations still appear in the unexposed control because rare spontaneous base-pairing errors occur during normal DNA replication.",
          "(a) 対照群（10<sup>8</sup> 細胞あたり 1.2〜1.4）に比べ、ベンゼンは 42.5〜44.1、低線量 UV は 18.5〜19.2、高線量 UV は 61.8〜64.0 へと突然変異頻度を大きく上昇させ、紫外線では線量依存的な増加がみられる。(b) 無関係な2つの遺伝子で増加量がほぼ同じであることは、変異原が特定の遺伝子を狙うのではなくゲノム全体にランダムに作用することを示している。対照群でも変異が生じるのは、通常の DNA 複製時にまれな偶発的コピーミスが起こるためである。",
          "(a) 相較對照組（每 10<sup>8</sup> 細胞 1.2–1.4 個突變），苯使頻率升至 42.5–44.1，低劑量紫外線升至 18.5–19.2，高劑量紫外線更升至 61.8–64.0，反映紫外線劑量越高突變越多。(b) 兩個無關基因增幅幾近相同，證明突變在基因組內隨機發生而不具靶向性。無誘變劑的對照組仍有少量突變，則源於正常 DNA 複製期間的自發性複製與修復錯誤。"
        )
      },

      /* q10: AHL MCQ diff 2 */
      {
        id: "d1-3-q10", type: "mcq", ahl: true, difficulty: 2, ref: "D1.3.2, D1.2.15", paper: "1A",
        stem: L(
          "A single-nucleotide polymorphism (SNP) is detected inside the middle of an intron of a human gene, far from any splice junction or regulatory site. What is the most likely effect on the protein translated from that gene?",
          "ヒト遺伝子のイントロン中央付近（スプライス部位や制御領域から離れた位置）に一塩基多型 (SNP) が見つかった。この遺伝子から翻訳されるタンパク質への影響として最も可能性が高いものはどれか。",
          "在人類基因某個內含子中段（遠離剪接點及調控區）發現一個單核苷酸多態性 (SNP)。此變異對最終翻譯出的蛋白質最可能有何影響？"
        ),
        options: [
          L("Every amino acid downstream of the intron will shift out of frame.", "イントロンより下流のすべてのアミノ酸の読み枠がずれる。", "內含子下游所有氨基酸都會發生移碼。"),
          L("No effect on the amino acid sequence, because introns are spliced out of pre-mRNA and do not code for amino acids.", "イントロンはスプライシングで除去されアミノ酸をコードしないため、アミノ酸配列への影響はない。", "對氨基酸序列沒有影響，因為內含子會在剪接時被切除且不編碼氨基酸。"),
          L("Translation will stop prematurely inside the ribosome.", "リボソーム内での翻訳が途中で強制終了する。", "核糖體內的翻譯會提早中止。"),
          L("The protein will double in length because DNA polymerase skips the intron.", "DNA ポリメラーゼがイントロンを飛ばすためタンパク質の長さが2倍になる。", "DNA 聚合酶跳過內含子令蛋白質長度加倍。")
        ],
        answer: 1,
        explanation: L(
          "B is correct: because introns are non-coding sequences spliced out of eukaryotic pre-mRNA before translation, a neutral SNP far from splice sites does not enter mature mRNA and leaves the amino acid sequence unchanged.",
          "B が正解です。イントロンは翻訳前のスプライシングで切り出される非コード領域であるため、スプライス部位から離れた SNP は成熟 mRNA に含まれず、アミノ酸配列を変えません。",
          "B 正確：內含子在翻譯前已從真核前體 mRNA 剪接切除，因此遠離剪接位點的中性 SNP 不會進入成熟 mRNA，氨基酸序列維持不變。"
        )
      },

      /* q11: AHL MCQ diff 1 */
      {
        id: "d1-3-q11", type: "mcq", ahl: true, difficulty: 1, ref: "D1.3.8", paper: "1A",
        stem: L(
          "How do geneticists use a gene knockout organism to determine the function of an uncharacterised gene?",
          "遺伝学者が機能不明の遺伝子の働きを明らかにするために、遺伝子ノックアウト生物をどのように利用するか。",
          "遺傳學家如何利用基因敲除生物來確定一個未知基因的功能？"
        ),
        options: [
          L("They insert extra promoters to overexpress the gene tenfold and measure mRNA half-life.", "プロモーターを追加して遺伝子を10倍過剰発現させ、mRNA の半減期を測定する。", "加插額外啟動子令該基因過度表現十倍並量度 mRNA 半衰期。"),
          L("They alter the gene to make it completely inoperative and compare the knockout phenotype against a wild-type control.", "その遺伝子を改変して完全に機能不全にし、ノックアウト個体の表現型を野生型対照群と比較する。", "改動該基因使其完全失活，再把敲除生物的表型與野生型對照組比較。"),
          L("They replace the gene with Cas9 mRNA so the organism digests all introns.", "遺伝子を Cas9 mRNA に置き換えてすべてのイントロンを分解させる。", "以 Cas9 mRNA 取代該基因使生物消化所有內含子。"),
          L("They expose wild-type embryos to X-rays until a desired adaptive mutation appears.", "望ましい適応的変異が現れるまで野生型胚に X 線を照射し続ける。", "持續以 X 射線照射野生型胚胎直至出現所需適應突變。")
        ],
        answer: 1,
        explanation: L(
          "B is correct: a gene knockout inactivates a target gene so no functional protein is made; comparing the knockout phenotype with a matched wild-type organism reveals the biological function lost when that gene is absent.",
          "B が正解です。遺伝子ノックアウトは標的遺伝子を不活性化し、正常な野生型対照群と表現型を比較することで、その遺伝子が担っていた本来の機能を特定する手法です。",
          "B 正確：基因敲除使目標基因完全失活，透過比對敲除個體與野生型對照組的表型差異，即可推斷該基因原本負責的生理功能。"
        )
      },

      /* q12: AHL MCQ diff 2 */
      {
        id: "d1-3-q12", type: "mcq", ahl: true, difficulty: 2, ref: "D1.3.9", paper: "1A",
        stem: L(
          "In CRISPR–Cas9 gene editing, what gives the editing complex its specificity for one chosen locus in a large eukaryotic genome?",
          "CRISPR–Cas9 遺伝子編集において、巨大な真核生物ゲノムの中からただ1か所の標的遺伝子座を正確に見つけ出す特異性を担っているものはどれか。",
          "在 CRISPR–Cas9 基因編輯中，是甚麼組件賦予編輯複合體在龐大真核基因組內精準鎖定單一目標位點的專一性？"
        ),
        options: [
          L("A ~20-nucleotide synthetic guide RNA that base-pairs complementarily with the target DNA sequence", "標的 DNA 配列と相補的に塩基対合する約 20 ヌクレオチドの合成ガイド RNA", "與目標 DNA 序列互補鹼基配對的約 20 個核苷酸合成引導 RNA"),
          L("DNA ligase sealing Okazaki fragments around the target promoter", "標的プロモーター周辺の岡崎フラグメントを連結する DNA リガーゼ", "封合目標啟動子周圍岡崎片段的 DNA 連接酶"),
          L("A random 3-base anticodon on an initiator tRNA", "開始 tRNA 上のランダムな3塩基アンチコドン", "起始 tRNA 上的隨機 3 鹼基反密碼子"),
          L("The proteasome enzyme binding to the 3′ poly-A tail", "3′ ポリAテールに結合するプロテアソーム酵素", "結合在 3′ poly-A 尾上的蛋白酶體")
        ],
        answer: 0,
        explanation: L(
          "A is correct: the engineered ~20-nucleotide guide RNA binds Cas9 and pairs complementarily with the matching DNA sequence, directing Cas9 to make a double-strand cut at that specific genomic site.",
          "A が正解です。設計された約 20 ヌクレオチドのガイド RNA が Cas9 と複合体を組み、相補的塩基対合で標的 DNA を認識して切断位置を指示します。",
          "A 正確：人工設計約 20 個核苷酸的引導 RNA 與 Cas9 結合，藉互補鹼基配對識別目標 DNA 序列並引導 Cas9 在該處切割。"
        )
      },

      /* q13: AHL MULTI diff 2 */
      {
        id: "d1-3-q13", type: "multi", ahl: true, difficulty: 2, ref: "D1.3.9", paper: "1A",
        stem: L(
          "Which statements accurately evaluate uses and ethical concerns of CRISPR–Cas9 gene editing? Select all that apply.",
          "CRISPR–Cas9 遺伝子編集の応用と倫理的課題に関する正しい評価をすべて選べ。",
          "下列哪些陳述準確評估 CRISPR–Cas9 基因編輯的應用與倫理爭議？(選出所有適用者)"
        ),
        options: [
          L("Somatic CRISPR editing of blood stem cells can treat single-gene disorders such as sickle cell anaemia without altering alleles inherited by children.", "造血幹細胞などの体細胞 CRISPR 編集は、子孫へ遺伝する対立遺伝子を変えずに鎌状赤血球症などの単一遺伝子疾患を治療できる。", "對造血幹細胞等進行體細胞 CRISPR 編輯，可在不改變傳給後代等位基因下治療鐮狀細胞貧血等單基因病。"),
          L("In agriculture, CRISPR–Cas9 can engineer disease-resistant or drought-tolerant crops.", "農業では、CRISPR–Cas9 を用いて耐病性や乾燥耐性をもつ作物を作出できる。", "在農業中，CRISPR–Cas9 可培育具抗病性或耐旱性的農作物。"),
          L("Human germline editing raises major ethical concerns because changes are heritable across future generations who cannot consent.", "ヒトの生殖細胞系列編集は、同意できない将来世代へ変化が遺伝する点で重大な倫理的懸念を引き起こす。", "人類生殖系編輯會把改變遺傳給無法表達同意的後代，因而引起重大倫理關注。"),
          L("Cas9 never cuts outside the intended target site because guide RNAs cannot tolerate any mismatched bases.", "ガイド RNA は1塩基のミスマッチも許容しないため、Cas9 が標的以外の場所を誤って切断（オフターゲット切断）することは絶対にない。", "由於引導 RNA 完全不容許任何鹼基錯配，Cas9 絕對不會在目標位點以外發生切割。")
        ],
        answer: [0, 1, 2],
        explanation: L(
          "A, B and C are correct evaluations of CRISPR–Cas9 applications and ethics. D is false: off-target cleavage at partially matching genomic sequences remains a real safety risk requiring careful screening.",
          "A・B・C が正解です。D は誤りで、部分的に似た配列を誤って切断するオフターゲット切断は現実的な安全上のリスクとして厳重な検証が必要です。",
          "A、B 和 C 皆為對 CRISPR–Cas9 應用與倫理的正確評估。D 錯誤，因引導 RNA 與局部相似序列錯配仍可能造成脫靶切割，是重大安全隱患。"
        )
      },

      /* q14: AHL SHORT Paper 2 diff 3 */
      {
        id: "d1-3-q14", type: "short", ahl: true, difficulty: 3, ref: "D1.3.9", paper: "2",
        commandTerm: "Evaluate", marks: 5,
        stem: L(
          "Outline how CRISPR–Cas9 can be used to disable or edit a target gene, and evaluate the ethical issues raised by human germline gene editing compared with somatic gene therapy.",
          "CRISPR–Cas9 を用いて標的遺伝子を不活性化または編集する仕組みを概説し、体細胞遺伝子治療と比較したヒト生殖細胞系列遺伝子編集の倫理的問題を評価せよ。",
          "概述如何利用 CRISPR–Cas9 使目標基因失活或進行編輯，並比較體細胞基因治療，評估人類生殖系基因編輯引發的倫理問題。"
        ),
        markscheme: [
          L("A synthetic ~20-nt guide RNA directs the Cas9 endonuclease to a complementary target DNA sequence by base pairing", "約 20 nt の合成ガイド RNA が相補的塩基対合によって Cas9 エンドヌクレアーゼを標的 DNA 配列へ導く", "約 20 nt 的合成引導 RNA 藉互補鹼基配對引導 Cas9 內切核酸酶前往目標 DNA 序列"),
          L("Cas9 makes a double-strand break; imperfect repair disrupts/knocks out the gene, while a supplied repair template allows precise sequence editing", "Cas9 が二本鎖切断を行い、修復鋳型なしでは機能喪失（ノックアウト）、修復鋳型を与えれば精密な配列編集が可能になる", "Cas9 切割形成雙鏈斷裂；無模板修復會破壞基因達致敲除，加入修復模板則可精準修改序列"),
          L("Benefit/distinction: somatic editing treats only consenting patients and is not inherited, whereas germline editing permanently alters offspring and all future generations", "利点と区別：体細胞編集は同意した患者本人のみに作用し遺伝しないが、生殖細胞系列編集は子孫と将来世代へ恒久的に遺伝する", "區別與益處：體細胞編輯僅治療知情同意的患者本人且不會遺傳，而生殖系編輯會永久改變後代及世世代代的基因組"),
          L("Ethical concerns: future generations cannot give consent; off-target cuts may introduce unintended harmful mutations/cancer", "倫理的課題：将来世代は同意できず、オフターゲット切断による予期せぬ有害変異や発がんリスクが遺伝する恐れがある", "倫理關注：未來後代無法表示同意，且脫靶切割可能產生並遺傳有害突變或癌症風險"),
          L("Equity/slippery slope: unequal global access to expensive therapies and ethical risk of non-medical genetic enhancement", "公平性と懸念：高額医療へのアクセス格差や、治療を超えた非医療的エンハンスメントへの乱用の懸念", "公平與濫用風險：昂貴療法加劇醫療資源不平等，以及滑向非治療性基因增強的倫理風險")
        ],
        modelAnswer: L(
          "In CRISPR–Cas9 editing, a synthetic ~20-nucleotide guide RNA pairs complementarily with a target DNA locus and positions the Cas9 endonuclease to make a double-strand break. Without a donor template, error-prone repair introduces small indels that knock out the gene; with a repair template, the sequence can be rewritten precisely. While somatic gene therapy can safely treat consenting patients with disorders like sickle cell anaemia without passing edits to children, human germline editing raises major ethical concerns: future descendants cannot give consent, off-target mutations could cause irreversible heritable harm, high costs threaten equity, and boundaries between medical therapy and non-medical enhancement remain contentious.",
          "CRISPR–Cas9 編集では、約 20 塩基の合成ガイド RNA が標的 DNA 配列と相補的に対合し、エンドヌクレアーゼ Cas9 に特定の位置で二本鎖切断を起こさせる。修復鋳型がなければ不正確な修復による挿入・欠失で遺伝子がノックアウトされ、修復鋳型を加えれば配列を精密に書き換えられる。体細胞遺伝子治療は同意した患者の鎌状赤血球症などを治療し子へ遺伝しない一方、ヒト生殖細胞系列の編集は、将来世代が同意できない点、オフターゲット変異が不可逆的に子孫へ伝わる危険性、治療費による格差、医療と能力増強の境界問題など重大な倫理的課題を伴う。",
          "在 CRISPR–Cas9 編輯中，約 20 個核苷酸的合成引導 RNA 與目標 DNA 位點互補配對，引導 Cas9 內切核酸酶切出雙鏈斷裂。沒有修復模板時，易出錯的細胞修復會產生小段插入或缺失從而敲除基因；提供修復模板則可精準改寫序列。相比只治療知情同意患者且不會遺傳的體細胞基因治療，人類生殖系編輯引發重大倫理爭議：後代無法給予同意、脫靶切割可能帶來不可逆的可遺傳傷害、高昂費用引致公平性問題，以及治療與非醫療基因增強之間的倫理界線。"
        )
      },

      /* q15: AHL SHORT Paper 2 CONSERVED SEQUENCES diff 3 */
      {
        id: "d1-3-q15", type: "short", ahl: true, difficulty: 3, ref: "D1.3.10", paper: "2",
        commandTerm: "Outline", marks: 4,
        stem: L(
          "Give two examples of conserved or highly conserved sequences in genomes, and outline two hypotheses that account for why these sequences change very little over evolutionary time.",
          "ゲノム中の保存配列または高度保存配列の例を2つ挙げ、これらの配列が進化の過程でほとんど変化しない理由を説明する2つの仮説を概説せよ。",
          "舉出基因組中保守或高度保守序列的兩個例子，並概述解釋這些序列在演化過程中極少改變的兩個假說。"
        ),
        markscheme: [
          L("Two valid examples: e.g. histone genes (such as histone H4), ribosomal RNA (rRNA) genes, cytochrome c, or conserved regulatory non-coding sequences", "妥当な例を2つ：例）ヒストン遺伝子（ヒストン H4 など）、rRNA 遺伝子、シトクロム c、保存された非コード制御配列", "兩個合理例子：如組蛋白基因（例如組蛋白 H4）、核糖體 RNA (rRNA) 基因、細胞色素 c 或保守非編碼調控序列"),
          L("Hypothesis 1 (Essential function / purifying selection): the product performs a critical structural or catalytic role", "仮説 1（必須機能と純化選択）：産物が生命維持に不可欠な構造・触媒機能を担っている", "假說 1（關鍵功能與純化選擇）：產物承擔極關鍵的結構或催化功能"),
          L("Almost any mutation impairs survival/reproduction and is rapidly eliminated by purifying natural selection", "そのためほぼすべての変異が適応度を下げ、純化自然選択によって速やかに排除される", "幾乎任何突變均會降低存活或繁殖能力，並迅速被純化自然選擇淘汰"),
          L("Hypothesis 2 (Slower local mutation rate): chromosomal packaging, base stability, or higher local DNA repair accuracy lowers the rate at which mutations arise in those regions", "仮説 2（低い局所変異率）：クロマチン構造による保護や高い局所 DNA 修復効率により、その領域での変異発生速度自体が低い", "假說 2（較低局部突變率）：染色質緊密包裝或極高局部 DNA 修復準確度令該區域新突變產生速率本身較低")
        ],
        modelAnswer: L(
          "Examples of highly conserved sequences include genes encoding histone proteins (such as histone H4) and ribosomal RNA (rRNA) genes. Two hypotheses explain their stability: (1) Essential function and purifying natural selection — because histones and rRNA perform vital structural and catalytic roles, almost any mutation reduces organism fitness and is swiftly eliminated by natural selection; (2) Slower local mutation rate — certain chromosomal regions are more protected by chromatin packing or repaired with higher accuracy, resulting in fewer mutations arising per generation.",
          "高度保存配列の例には、ヒストンタンパク質（ヒストン H4 など）の遺伝子や rRNA 遺伝子がある。その理由は次の2つの仮説で説明される。(1) 必須の機能と純化自然選択：ヒストンや rRNA は生命維持に不可欠な構造・触媒機能を担うため、ほとんどの変異が適応度を下げて自然選択により直ちに排除される。(2) 局所的に低い変異率：染色体上の特定領域はクロマチンによる保護や高精度な DNA 修復により、そもそも変異が発生する頻度が低い。",
          "高度保守序列的例子包括編碼組蛋白（如組蛋白 H4）的基因及核糖體 RNA (rRNA) 基因。兩個假說解釋其穩定性：(1) 關鍵功能與純化自然選擇——由於組蛋白和 rRNA 承擔極為重要的結構或催化功能，幾乎任何突變都會降低生物適應度並迅速被自然選擇淘汰；(2) 較低的局部突變率——染色體部分區域受緊密染色質保護或擁有更高精度的局部 DNA 修復機制，使每代新發生的突變本身較少。"
        )
      },

      /* q16: AHL SHORT Paper 1B DATA TABLE CRISPR + CONSERVED GENES diff 3 */
      {
        id: "d1-3-q16", type: "short", ahl: true, difficulty: 3, ref: "D1.3.8–10", paper: "1B",
        commandTerm: "Deduce", marks: 4,
        data: L(
          "<p>Biologists compared amino acid sequence divergence between humans and mice across three proteins (Gene A, Gene B, Gene C) and then used CRISPR–Cas9 to knock out each gene individually in mouse embryos (illustrative data).</p>" +
          "<table><tr><th>Gene</th><th>Amino acid identity (human vs mouse) / %</th><th>Embryonic survival after CRISPR knockout / %</th><th>Off-target cut rate with 20-nt gRNA (G1 vs G2)</th></tr>" +
          "<tr><td><strong>Gene A (histone H4)</strong></td><td>100.0</td><td>0 (lethal at early cleavage)</td><td>G1: 0.02% &nbsp;|&nbsp; G2: 2.8%</td></tr>" +
          "<tr><td><strong>Gene B (haemoglobin β)</strong></td><td>80.1</td><td>78 (survives with severe anaemia)</td><td>—</td></tr>" +
          "<tr><td><strong>Gene C (olfactory receptor 7)</strong></td><td>64.5</td><td>99 (viable; reduced smell for 1 odour)</td><td>—</td></tr></table>",
          "<p>生物学者らが 3 つの遺伝子（遺伝子 A・B・C）についてヒトとマウスのアミノ酸配列一致率を比較し、さらに CRISPR–Cas9 で各遺伝子をマウス胚で個別にノックアウトした（説明用データ）。</p>" +
          "<table><tr><th>遺伝子</th><th>アミノ酸配列一致率 (ヒト vs マウス) / %</th><th>ノックアウト後の胚生存率 / %</th><th>20-nt gRNA (G1 vs G2) によるオフターゲット切断率</th></tr>" +
          "<tr><td><strong>遺伝子 A (ヒストン H4)</strong></td><td>100.0</td><td>0 (初期卵割で致死)</td><td>G1: 0.02% &nbsp;|&nbsp; G2: 2.8%</td></tr>" +
          "<tr><td><strong>遺伝子 B (βグロビン)</strong></td><td>80.1</td><td>78 (重度貧血で生存)</td><td>—</td></tr>" +
          "<tr><td><strong>遺伝子 C (嗅覚受容体 7)</strong></td><td>64.5</td><td>99 (生存可；特定臭気への反応低下)</td><td>—</td></tr></table>",
          "<p>生物學家比較人類與小鼠三個基因（基因 A、基因 B、基因 C）的氨基酸序列一致率，並利用 CRISPR–Cas9 在小鼠胚胎分別進行基因敲除（示意數據）。</p>" +
          "<table><tr><th>基因</th><th>氨基酸序列一致率（人類 vs 小鼠）/ %</th><th>基因敲除後胚胎存活率 / %</th><th>兩條 20-nt gRNA（G1 對 G2）的脫靶切割率</th></tr>" +
          "<tr><td><strong>基因 A（組蛋白 H4）</strong></td><td>100.0</td><td>0（早期卵裂致死）</td><td>G1: 0.02% &nbsp;|&nbsp; G2: 2.8%</td></tr>" +
          "<tr><td><strong>基因 B（β-珠蛋白）</strong></td><td>80.1</td><td>78（嚴重貧血但存活）</td><td>—</td></tr>" +
          "<tr><td><strong>基因 C（嗅覺受體 7）</strong></td><td>64.5</td><td>99（可存活；對單一氣味嗅覺下降）</td><td>—</td></tr></table>"
        ),
        stem: L(
          "(a) Using the knockout survival data, explain which hypothesis for conserved sequences is strongly supported by Gene A (100% identity) compared with Gene C (64.5% identity). [2] (b) Identify which guide RNA (G1 or G2) should be chosen for research on Gene A and explain why, referencing the precautionary principle. [2]",
          "(a) ノックアウト生存率のデータを用いて、遺伝子 A（一致率 100%）と遺伝子 C（一致率 64.5%）の比較が保存配列に関するどちらの仮説を強く支持するか説明せよ。[2] (b) 遺伝子 A の研究にはガイド RNA G1 と G2 のどちらを選ぶべきか特定し、予防原則に触れて理由を説明せよ。[2]",
          "(a) 運用基因敲除存活率數據，比較基因 A（100% 一致）與基因 C（64.5% 一致），解釋哪個保守序列假說獲得強烈支持。[2] (b) 指出研究基因 A 時應選用引導 RNA G1 還是 G2，並結合預防原則解釋原因。[2]"
        ),
        markscheme: [
          L("Supports the essential function / purifying natural selection hypothesis", "必須機能と純化自然選択の仮説を支持する", "支持關鍵功能與純化自然選擇假說"),
          L("Knocking out Gene A causes 0% survival (lethal), showing it is essential so variants are eliminated by purifying selection, whereas knocking out Gene C leaves 99% survival with minimal harm, permitting divergence", "遺伝子 A のノックアウトは生存率 0%（致死）であり不可欠なため変異体が純化選択で排除される一方、遺伝子 C は 99% 生存し許容度が高いため多様化できた", "敲除基因 A 令存活率跌至 0%（致死），顯示其極關鍵故變異體被純化選擇淘汰；敲除基因 C 仍達 99% 存活，反映容忍較高變異"),
          L("Guide RNA G1 should be chosen because its off-target cut rate (0.02%) is 140 times lower than G2 (2.8%)", "G1 を選ぶべきである。G1 のオフターゲット切断率 (0.02%) は G2 (2.8%) より 140 倍低いため", "應選用引導 RNA G1，因其脫靶切割率 (0.02%) 比 G2 (2.8%) 低 140 倍"),
          L("By the precautionary principle, minimising off-target double-strand cuts avoids confounding phenotypes in knockouts and avoids harmful unintended mutations", "予防原則に基づき、オフターゲットの二本鎖切断を最小限に抑えることで実験結果の誤解釈や有害な意図しない変異を防げるため", "依據預防原則，把脫靶雙鏈切割降至最低可避免敲除實驗出現混淆表型及預防有害的意外突變")
        ],
        modelAnswer: L(
          "(a) The data strongly support the purifying natural selection hypothesis: knocking out Gene A (histone H4, 100% conserved) yields 0% embryonic survival, proving it is essential so almost any amino acid change is lethal and eliminated by purifying selection. By contrast, knocking out Gene C leaves 99% survival with only a minor olfactory change, allowing mutations to accumulate to 64.5% identity. (b) Guide RNA G1 should be selected because its off-target cut rate is 0.02% versus 2.8% for G2; following the precautionary principle, minimising off-target cuts prevents unintended mutations elsewhere in the genome from harming the organism or confounding the knockout phenotype.",
          "(a) このデータは必須機能と純化自然選択の仮説を強く支持している。100% 保存された遺伝子 A（ヒストン H4）をノックアウトすると胚生存率が 0%（致死）となることから、あらゆる変化が致命的で純化選択により排除されることがわかる。一方、遺伝子 C はノックアウトしても 99% 生存するため変異が蓄積して一致率が 64.5% まで低下した。(b) ガイド RNA は G1 を選ぶべきである。G1 のオフターゲット切断率は 0.02% と G2（2.8%）よりはるかに低く、予防原則に従って意図しない部位の二本鎖切断と有害変異や実験の交絡を防ぐ必要があるためである。",
          "(a) 數據強烈支持關鍵功能與純化自然選擇假說：100% 保守的基因 A（組蛋白 H4）被敲除後胚胎存活率為 0%（致死），證明其功能不可或缺，任何有害改變都會迅速被純化自然選擇淘汰；相反基因 C 敲除後仍有 99% 存活率且僅嗅覺略降，因此容許突變累積至 64.5% 一致率。(b) 應選用引導 RNA G1，因為其脫靶切割率僅為 0.02%，遠低於 G2 的 2.8%；按照預防原則，盡量減少脫靶雙鏈切割能防止基因組其他位置出現意外有害突變或干擾敲除實驗結果。"
        )
      }
    ]
  });
})();
