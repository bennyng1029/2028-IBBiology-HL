/* D3.1 Reproduction — IB Biology (first assessment 2025). Original explanations; see docs/syllabus-d.md for the guide statements. */
(function () {
  var L = function (en, ja, zh) { return { en: en, ja: ja, zh: zh }; };

  function maleSvg(lang) {
    var T = {
      aria: {
        en: "Labelled sagittal diagram of the human male reproductive system showing testis, scrotum, epididymis, sperm duct, seminal vesicle, prostate gland, urethra and penis with erectile tissue",
        ja: "ヒト男性の生殖器の模式図（精巣・陰嚢・精巣上体・輸精管・精嚢・前立腺・尿道・勃起組織を含む陰茎）",
        zh: "人類男性生殖系統標註縱切面圖，顯示睪丸、陰囊、附睪、輸精管、精囊、前列腺、尿道及含勃起組織的陰莖"
      },
      bladder: { en: "Urinary bladder", ja: "膀胱", zh: "膀胱" },
      spermDuct: { en: "Sperm duct (vas deferens)", ja: "輸精管", zh: "輸精管" },
      semVes: { en: "Seminal vesicle", ja: "精嚢", zh: "精囊" },
      prostate: { en: "Prostate gland", ja: "前立腺", zh: "前列腺" },
      erectile: { en: "Erectile tissue (in penis)", ja: "勃起組織（陰茎内）", zh: "勃起組織（陰莖內）" },
      urethra: { en: "Urethra", ja: "尿道", zh: "尿道" },
      penis: { en: "Penis", ja: "陰茎", zh: "陰莖" },
      epididymis: { en: "Epididymis", ja: "精巣上体", zh: "附睪" },
      testis: { en: "Testis", ja: "精巣", zh: "睪丸" },
      scrotum: { en: "Scrotum", ja: "陰嚢", zh: "陰囊" },
      cap: {
        en: "Human male reproductive system (sagittal view): sperm form in the testes, mature in the epididymis, travel via the sperm duct, mix with secretions from the seminal vesicles and prostate gland, and leave through the urethra.",
        ja: "ヒト男性の生殖器（矢状断面）：精巣で作られた精子は精巣上体で成熟し、輸精管を通り、精嚢と前立腺の分泌液と混ざって尿道から排出されます。",
        zh: "人類男性生殖系統（縱切面圖）：精子在睪丸產生，於附睪成熟，經輸精管輸送，與精囊及前列腺分泌液混合後經尿道排出。"
      }
    };
    var l = function (k) { return T[k][lang] || T[k].en; };
    var id = "d31-male-" + lang;
    return '<figure><svg viewBox="0 0 560 305" width="100%" role="img" aria-label="' + l("aria") + '" style="max-width:580px;font-family:var(--font-body,sans-serif)">' +
      '<defs><marker id="' + id + '-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="var(--ink-2,#364254)"/></marker></defs>' +
      '<rect x="6" y="6" width="548" height="293" rx="4" fill="var(--surface-2,#edf1f6)" stroke="var(--line,#d3dae5)"/>' +
      '<g transform="translate(36,0)">' +
      /* Bladder */
      '<path d="M 190 58 C 228 46 276 62 278 102 C 280 132 252 146 226 146 C 202 146 184 128 184 96 C 184 74 184 62 190 58 Z" fill="var(--warn-soft,#fcf0d6)" stroke="var(--ink-2,#364254)" stroke-width="1.5"/>' +
      /* Seminal vesicle behind bladder */
      '<path d="M 278 90 C 304 72 328 76 324 98 C 320 116 296 126 274 124 Z" fill="var(--theme-d-soft,#fbecd8)" stroke="var(--theme-d,#9c4808)" stroke-width="1.6"/>' +
      /* Prostate gland below bladder */
      '<path d="M 212 145 C 230 140 264 144 268 164 C 268 182 246 188 226 184 C 210 180 206 158 212 145 Z" fill="var(--accent-soft,#dceff2)" stroke="var(--accent,#0a6c7d)" stroke-width="1.6"/>' +
      /* Penis outline and erectile tissue */
      '<path d="M 218 178 C 194 178 160 170 118 168 C 92 167 74 176 74 192 C 74 208 92 216 118 216 C 154 216 186 218 206 218" fill="var(--surface,#ffffff)" stroke="var(--ink,#101826)" stroke-width="1.8"/>' +
      '<rect x="92" y="176" width="108" height="14" rx="7" fill="var(--theme-b-soft,#f9e1e8)" stroke="var(--theme-b,#b3254f)" stroke-width="1.3"/>' +
      '<rect x="96" y="198" width="106" height="11" rx="5" fill="var(--theme-b-soft,#f9e1e8)" stroke="var(--theme-b,#b3254f)" stroke-width="1.1"/>' +
      /* Urethra tube from bladder through prostate and penis */
      '<path d="M 236 146 L 238 178 C 238 190 226 194 208 194 L 82 194" fill="none" stroke="var(--accent,#0a6c7d)" stroke-width="3.2" stroke-linecap="round"/>' +
      /* Scrotum and testis */
      '<path d="M 206 218 C 204 252 218 282 248 282 C 276 282 290 256 284 220" fill="var(--surface,#ffffff)" stroke="var(--ink,#101826)" stroke-width="1.7"/>' +
      '<ellipse cx="246" cy="248" rx="22" ry="25" fill="var(--theme-a-soft,#e1e8fa)" stroke="var(--theme-a,#2650c2)" stroke-width="1.6"/>' +
      /* Epididymis cap on testis */
      '<path d="M 262 224 C 276 226 278 248 272 266 C 266 274 256 272 260 260 C 265 248 262 234 252 228 Z" fill="var(--theme-d-soft,#fbecd8)" stroke="var(--theme-d,#9c4808)" stroke-width="1.5"/>' +
      /* Sperm duct (vas deferens) looping over bladder to seminal vesicle/prostate */
      '<path d="M 268 228 C 272 198 202 152 174 114 C 154 84 176 42 226 42 C 274 42 290 74 282 110 C 276 130 260 144 250 156" fill="none" stroke="var(--theme-d,#9c4808)" stroke-width="2.6" stroke-linecap="round" marker-end="url(#' + id + '-arr)"/>' +
      /* Leader lines and labels */
      '<g stroke="var(--ink-2,#364254)" stroke-width="1" stroke-dasharray="2 2">' +
      '<line x1="166" y1="78" x2="112" y2="50"/>' + /* sperm duct */
      '<line x1="215" y1="88" x2="112" y2="90"/>' + /* bladder */
      '<line x1="312" y1="92" x2="364" y2="74"/>' + /* seminal vesicle */
      '<line x1="264" y1="166" x2="364" y2="148"/>' + /* prostate */
      '<line x1="142" y1="180" x2="124" y2="132"/>' + /* erectile tissue */
      '<line x1="112" y1="194" x2="82" y2="236"/>' + /* urethra */
      '<line x1="88" y1="208" x2="62" y2="262"/>' + /* penis */
      '<line x1="274" y1="244" x2="364" y2="220"/>' + /* epididymis */
      '<line x1="252" y1="252" x2="364" y2="252"/>' + /* testis */
      '<line x1="274" y1="274" x2="364" y2="282"/>' + /* scrotum */
      '</g>' +
      '<g font-size="10" fill="var(--ink,#101826)">' +
      '<text x="108" y="47" text-anchor="end" font-weight="700">' + l("spermDuct") + '</text>' +
      '<text x="108" y="94" text-anchor="end" fill="var(--muted,#566376)">' + l("bladder") + '</text>' +
      '<text x="124" y="126" text-anchor="middle" font-weight="700">' + l("erectile") + '</text>' +
      '<text x="80" y="246" text-anchor="end" font-weight="700">' + l("urethra") + '</text>' +
      '<text x="62" y="276" text-anchor="middle" font-weight="700">' + l("penis") + '</text>' +
      '<text x="368" y="77" font-weight="700">' + l("semVes") + '</text>' +
      '<text x="368" y="152" font-weight="700">' + l("prostate") + '</text>' +
      '<text x="368" y="224" font-weight="700">' + l("epididymis") + '</text>' +
      '<text x="368" y="256" font-weight="700">' + l("testis") + '</text>' +
      '<text x="368" y="286" font-weight="700">' + l("scrotum") + '</text>' +
      '</g></g></svg><figcaption>' + l("cap") + '</figcaption></figure>';
  }

  function femaleSvg(lang) {
    var T = {
      aria: {
        en: "Labelled frontal cross-section diagram of the human female reproductive system showing ovary, oviduct, uterus, cervix, vagina and vulva",
        ja: "ヒト女性の生殖器の正面断面図（卵巣・輸卵管・子宮・子宮頸部・膣・外陰部）",
        zh: "人類女性生殖系統標註正面縱切面圖，顯示卵巢、輸卵管、子宮、子宮頸、陰道與外陰"
      },
      oviduct: { en: "Oviduct (fallopian tube)", ja: "輸卵管（卵管）", zh: "輸卵管" },
      ovary: { en: "Ovary", ja: "卵巣", zh: "卵巢" },
      uterus: { en: "Uterus (endometrium + muscle wall)", ja: "子宮（子宮内膜＋筋層）", zh: "子宮（子宮內膜與肌壁）" },
      cervix: { en: "Cervix", ja: "子宮頸部", zh: "子宮頸" },
      vagina: { en: "Vagina", ja: "膣", zh: "陰道" },
      vulva: { en: "Vulva (external opening)", ja: "外陰部（外生殖器）", zh: "外陰（外生殖器）" },
      cap: {
        en: "Human female reproductive system (frontal cross-section): oocytes are released from the ovary into the oviduct (site of fertilisation), embryos implant in the uterine lining (endometrium), and the cervix leads to the vagina and external vulva.",
        ja: "ヒト女性の生殖器（正面断面）：卵巣から排卵された卵母細胞は輸卵管（受精の場）へ入り、胚は子宮内膜に着床します。子宮頸部は膣と外陰部へ続きます。",
        zh: "人類女性生殖系統（正面切面圖）：卵母細胞從卵巢排出進入輸卵管（受精地點），胚胎著床於子宮內膜，子宮頸通往陰道與外陰。"
      }
    };
    var l = function (k) { return T[k][lang] || T[k].en; };
    return '<figure><svg viewBox="0 0 520 285" width="100%" role="img" aria-label="' + l("aria") + '" style="max-width:560px;font-family:var(--font-body,sans-serif)">' +
      '<rect x="6" y="6" width="508" height="273" rx="4" fill="var(--surface-2,#edf1f6)" stroke="var(--line,#d3dae5)"/>' +
      /* Outer uterus muscular wall + oviducts */
      '<path d="M 204 72 C 228 46 292 46 316 72 C 338 96 318 144 284 166 L 284 186 L 236 186 L 236 166 C 202 144 182 96 204 72 Z" fill="var(--theme-b-soft,#f9e1e8)" stroke="var(--theme-b,#b3254f)" stroke-width="1.8"/>' +
      /* Inner uterine cavity + endometrium lining */
      '<path d="M 218 82 C 234 66 286 66 302 82 C 306 108 292 142 268 158 L 268 186 L 252 186 L 252 158 C 228 142 214 108 218 82 Z" fill="var(--surface,#ffffff)" stroke="var(--bad,#b93227)" stroke-width="2.2"/>' +
      /* Left & right oviducts (fallopian tubes) curving out to fimbriae */
      '<path d="M 212 78 C 172 62 128 66 114 96 C 108 108 112 122 122 124" fill="none" stroke="var(--theme-b,#b3254f)" stroke-width="10" stroke-linecap="round"/>' +
      '<path d="M 212 78 C 172 62 128 66 114 96 C 108 108 112 122 122 124" fill="none" stroke="var(--surface,#ffffff)" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M 308 78 C 348 62 392 66 406 96 C 412 108 408 122 398 124" fill="none" stroke="var(--theme-b,#b3254f)" stroke-width="10" stroke-linecap="round"/>' +
      '<path d="M 308 78 C 348 62 392 66 406 96 C 412 108 408 122 398 124" fill="none" stroke="var(--surface,#ffffff)" stroke-width="5" stroke-linecap="round"/>' +
      /* Ovaries */
      '<ellipse cx="144" cy="116" rx="22" ry="14" fill="var(--theme-d-soft,#fbecd8)" stroke="var(--theme-d,#9c4808)" stroke-width="1.6"/>' +
      '<ellipse cx="376" cy="116" rx="22" ry="14" fill="var(--theme-d-soft,#fbecd8)" stroke="var(--theme-d,#9c4808)" stroke-width="1.6"/>' +
      '<circle cx="138" cy="115" r="4" fill="var(--theme-d,#9c4808)"/><circle cx="150" cy="118" r="3" fill="var(--theme-d,#9c4808)"/>' +
      '<circle cx="372" cy="114" r="4" fill="var(--theme-d,#9c4808)"/><circle cx="383" cy="118" r="3" fill="var(--theme-d,#9c4808)"/>' +
      /* Cervix narrowing and vagina */
      '<rect x="234" y="168" width="52" height="18" rx="4" fill="var(--accent-soft,#dceff2)" stroke="var(--accent,#0a6c7d)" stroke-width="1.5"/>' +
      '<rect x="253" y="164" width="14" height="24" fill="var(--surface,#ffffff)" stroke="var(--ink-2,#364254)" stroke-width="1"/>' +
      '<path d="M 234 186 L 230 248 L 290 248 L 286 186 Z" fill="var(--surface,#ffffff)" stroke="var(--ink,#101826)" stroke-width="1.7"/>' +
      '<line x1="252" y1="188" x2="252" y2="248" stroke="var(--line-strong,#9facbd)" stroke-dasharray="3 3"/>' +
      '<line x1="268" y1="188" x2="268" y2="248" stroke="var(--line-strong,#9facbd)" stroke-dasharray="3 3"/>' +
      /* Vulva folds */
      '<path d="M 214 248 C 228 264 292 264 306 248" fill="none" stroke="var(--ink,#101826)" stroke-width="2"/>' +
      '<path d="M 232 248 C 244 258 276 258 288 248" fill="none" stroke="var(--theme-b,#b3254f)" stroke-width="1.6"/>' +
      /* Leader lines and labels */
      '<g stroke="var(--ink-2,#364254)" stroke-width="1" stroke-dasharray="2 2">' +
      '<line x1="358" y1="68" x2="358" y2="34"/>' +
      '<line x1="396" y1="116" x2="424" y2="116"/>' +
      '<line x1="224" y1="98" x2="116" y2="48"/>' +
      '<line x1="286" y1="177" x2="366" y2="177"/>' +
      '<line x1="288" y1="218" x2="366" y2="218"/>' +
      '<line x1="294" y1="254" x2="366" y2="258"/>' +
      '</g>' +
      '<g font-size="11" fill="var(--ink,#101826)">' +
      '<text x="358" y="28" text-anchor="middle" font-weight="700">' + l("oviduct") + '</text>' +
      '<text x="428" y="120" font-weight="700">' + l("ovary") + '</text>' +
      '<text x="114" y="42" text-anchor="middle" font-weight="700">' + l("uterus") + '</text>' +
      '<text x="370" y="181" font-weight="700">' + l("cervix") + '</text>' +
      '<text x="370" y="222" font-weight="700">' + l("vagina") + '</text>' +
      '<text x="370" y="262" font-weight="700">' + l("vulva") + '</text>' +
      '</g></svg><figcaption>' + l("cap") + '</figcaption></figure>';
  }

  function flowerSvg(lang) {
    var T = {
      aria: {
        en: "Labelled longitudinal diagram of an insect-pollinated flower showing sepals, petals, stamen (anther and filament), pollen, carpel (stigma, style, ovary and ovule)",
        ja: "虫媒花の縦断面図（がく片・花弁・雄しべ［葯と花糸］・花粉・雌しべ［柱頭・花柱・子房・胚珠］）",
        zh: "蟲媒花標註縱切面圖，顯示萼片、花瓣、雄蕊（花藥與花絲）、花粉及心皮／雌蕊（柱頭、花柱、子房與胚珠）"
      },
      stigma: { en: "Stigma (carpel)", ja: "柱頭（雌しべ）", zh: "柱頭（雌蕊）" },
      style: { en: "Style (carpel)", ja: "花柱（雌しべ）", zh: "花柱（雌蕊）" },
      ovary: { en: "Ovary (carpel)", ja: "子房（雌しべ）", zh: "子房（雌蕊）" },
      ovule: { en: "Ovule (contains egg cell)", ja: "胚珠（卵細胞を含む）", zh: "胚珠（含卵細胞）" },
      anther: { en: "Anther (stamen)", ja: "葯（雄しべ）", zh: "花藥（雄蕊）" },
      filament: { en: "Filament (stamen)", ja: "花糸（雄しべ）", zh: "花絲（雄蕊）" },
      pollen: { en: "Pollen grains", ja: "花粉粒", zh: "花粉粒" },
      petal: { en: "Petal (brightly coloured)", ja: "花弁（鮮やかな色）", zh: "花瓣（鮮豔吸引昆蟲）" },
      sepal: { en: "Sepal", ja: "がく片", zh: "萼片" },
      nectary: { en: "Nectary", ja: "蜜腺", zh: "蜜腺" },
      cap: {
        en: "Insect-pollinated flower (longitudinal section): anthers produce sticky pollen on filaments within bright petals; the carpel comprises stigma, style and ovary housing ovules.",
        ja: "虫媒花（縦断面）：鮮やかな花弁の内側で花糸の先の葯が花粉を作り、雌しべは柱頭・花柱・胚珠を含む子房からなります。",
        zh: "蟲媒花（縱切面）：鮮豔花瓣內側的花絲頂端有產生花粉的花藥；雌蕊（心皮）由柱頭、花柱與內藏胚珠的子房組成。"
      }
    };
    var l = function (k) { return T[k][lang] || T[k].en; };
    return '<figure><svg viewBox="0 0 540 285" width="100%" role="img" aria-label="' + l("aria") + '" style="max-width:560px;font-family:var(--font-body,sans-serif)">' +
      '<rect x="6" y="6" width="528" height="273" rx="4" fill="var(--surface-2,#edf1f6)" stroke="var(--line,#d3dae5)"/>' +
      '<g transform="translate(20,0)">' +
      /* Stem & receptacle */
      '<rect x="242" y="226" width="16" height="44" fill="var(--theme-c-soft,#dff3e8)" stroke="var(--theme-c,#117347)" stroke-width="1.5"/>' +
      '<path d="M 218 228 Q 250 212 282 228 Z" fill="var(--theme-c-soft,#dff3e8)" stroke="var(--theme-c,#117347)" stroke-width="1.5"/>' +
      /* Sepals */
      '<path d="M 224 222 C 194 228 164 218 152 204 C 176 202 204 206 226 214 Z" fill="var(--theme-c-soft,#dff3e8)" stroke="var(--theme-c,#117347)" stroke-width="1.6"/>' +
      '<path d="M 276 222 C 306 228 336 218 348 204 C 324 202 296 206 274 214 Z" fill="var(--theme-c-soft,#dff3e8)" stroke="var(--theme-c,#117347)" stroke-width="1.6"/>' +
      /* Petals */
      '<path d="M 226 214 C 154 196 122 126 146 56 C 178 64 212 116 232 198 Z" fill="var(--theme-b-soft,#f9e1e8)" stroke="var(--theme-b,#b3254f)" stroke-width="1.8"/>' +
      '<path d="M 274 214 C 346 196 378 126 354 56 C 322 64 288 116 268 198 Z" fill="var(--theme-b-soft,#f9e1e8)" stroke="var(--theme-b,#b3254f)" stroke-width="1.8"/>' +
      /* Nectaries at base */
      '<circle cx="222" cy="212" r="5" fill="var(--warn-line,#d48806)"/>' +
      '<circle cx="278" cy="212" r="5" fill="var(--warn-line,#d48806)"/>' +
      /* Stamens (left & right) */
      '<path d="M 226 208 C 206 168 198 128 198 102" fill="none" stroke="var(--ink-2,#364254)" stroke-width="2.2"/>' +
      '<path d="M 274 208 C 294 168 302 128 302 102" fill="none" stroke="var(--ink-2,#364254)" stroke-width="2.2"/>' +
      '<ellipse cx="198" cy="94" rx="12" ry="7" fill="var(--warn-soft,#fcf0d6)" stroke="var(--warn,#8a5200)" stroke-width="1.6"/>' +
      '<ellipse cx="302" cy="94" rx="12" ry="7" fill="var(--warn-soft,#fcf0d6)" stroke="var(--warn,#8a5200)" stroke-width="1.6"/>' +
      /* Pollen grains */
      '<g fill="var(--warn,#8a5200)"><circle cx="186" cy="84" r="2.2"/><circle cx="195" cy="79" r="2.2"/><circle cx="206" cy="83" r="2.2"/><circle cx="295" cy="80" r="2.2"/><circle cx="306" cy="82" r="2.2"/></g>' +
      /* Carpel: ovary + style + stigma */
      '<path d="M 244 82 L 244 152 C 224 164 222 198 238 214 L 262 214 C 278 198 276 164 256 152 L 256 82 Z" fill="var(--good-soft,#ddf2e6)" stroke="var(--good,#14724a)" stroke-width="1.7"/>' +
      '<ellipse cx="250" cy="76" rx="15" ry="7" fill="var(--good-soft,#ddf2e6)" stroke="var(--good,#14724a)" stroke-width="1.7"/>' +
      /* Ovules inside ovary */
      '<ellipse cx="243" cy="180" rx="6" ry="5" fill="var(--surface,#ffffff)" stroke="var(--accent,#0a6c7d)" stroke-width="1.4"/>' +
      '<ellipse cx="257" cy="196" rx="6" ry="5" fill="var(--surface,#ffffff)" stroke="var(--accent,#0a6c7d)" stroke-width="1.4"/>' +
      '<circle cx="243" cy="180" r="1.8" fill="var(--accent,#0a6c7d)"/><circle cx="257" cy="196" r="1.8" fill="var(--accent,#0a6c7d)"/>' +
      /* Leader lines and labels */
      '<g stroke="var(--ink-2,#364254)" stroke-width="1" stroke-dasharray="2 2">' +
      '<line x1="250" y1="68" x2="250" y2="38"/>' + /* stigma */
      '<line x1="256" y1="118" x2="368" y2="118"/>' + /* style */
      '<line x1="270" y1="176" x2="368" y2="162"/>' + /* ovary */
      '<line x1="263" y1="196" x2="368" y2="196"/>' + /* ovule */
      '<line x1="282" y1="214" x2="368" y2="232"/>' + /* nectary */
      '<line x1="336" y1="212" x2="368" y2="262"/>' + /* sepal */
      '<line x1="186" y1="80" x2="122" y2="44"/>' + /* pollen */
      '<line x1="186" y1="94" x2="122" y2="86"/>' + /* anther */
      '<line x1="202" y1="136" x2="122" y2="136"/>' + /* filament */
      '<line x1="146" y1="158" x2="122" y2="182"/>' + /* petal */
      '</g>' +
      '<g font-size="10" fill="var(--ink,#101826)">' +
      '<text x="250" y="32" text-anchor="middle" font-weight="700">' + l("stigma") + '</text>' +
      '<text x="372" y="122" font-weight="700">' + l("style") + '</text>' +
      '<text x="372" y="166" font-weight="700">' + l("ovary") + '</text>' +
      '<text x="372" y="200" font-weight="700">' + l("ovule") + '</text>' +
      '<text x="372" y="236" fill="var(--muted,#566376)">' + l("nectary") + '</text>' +
      '<text x="372" y="266" font-weight="700">' + l("sepal") + '</text>' +
      '<text x="118" y="48" text-anchor="end" font-weight="700">' + l("pollen") + '</text>' +
      '<text x="118" y="90" text-anchor="end" font-weight="700">' + l("anther") + '</text>' +
      '<text x="118" y="140" text-anchor="end" font-weight="700">' + l("filament") + '</text>' +
      '<text x="118" y="186" text-anchor="end" font-weight="700">' + l("petal") + '</text>' +
      '</g></g></svg><figcaption>' + l("cap") + '</figcaption></figure>';
  }

  function blastocystSvg(lang) {
    var T = {
      aria: {
        en: "Labelled diagram of a human blastocyst implanting into the endometrium showing trophoblast, inner cell mass and fluid cavity",
        ja: "子宮内膜に着床するヒト胚盤胞の模式図（栄養芽層・内細胞塊・胞胚腔・子宮内膜）",
        zh: "著床於子宮內膜的人類囊胚標註圖，顯示滋養層、內細胞團、囊胚腔及子宮內膜"
      },
      troph: { en: "Trophoblast (secretes hCG; forms placenta)", ja: "栄養芽層（hCG分泌・胎盤を形成）", zh: "滋養層（分泌 hCG；形成胎盤）" },
      icm: { en: "Inner cell mass (forms embryo)", ja: "内細胞塊（胚を形成）", zh: "內細胞團（形成胚胎）" },
      cav: { en: "Fluid-filled cavity", ja: "液体で満たされた腔", zh: "充滿液體的囊胚腔" },
      endo: { en: "Thickened vascularised endometrium", ja: "肥厚し血管が発達した子宮内膜", zh: "增厚且血管豐富的子宮內膜" },
      cap: {
        en: "Blastocyst (~day 5–7): an outer trophoblast layer encloses a fluid cavity and an inner cell mass, implanting into the thickened vascularised endometrium.",
        ja: "胚盤胞（受精5〜7日目）：外側の栄養芽層が液体の腔と内細胞塊を包み、血管が発達した厚い子宮内膜に着床します。",
        zh: "囊胚（約第 5–7 天）：外層滋養層包圍液體腔與內細胞團，並植入增厚且血管豐富的子宮內膜。"
      }
    };
    var l = function (k) { return T[k][lang] || T[k].en; };
    return '<figure><svg viewBox="0 0 550 220" width="100%" role="img" aria-label="' + l("aria") + '" style="max-width:560px;font-family:var(--font-body,sans-serif)">' +
      '<rect x="6" y="6" width="538" height="208" rx="4" fill="var(--surface-2,#edf1f6)" stroke="var(--line,#d3dae5)"/>' +
      /* Endometrium layer at bottom */
      '<path d="M 16 144 Q 100 138 158 148 Q 220 176 282 148 Q 360 138 534 144 L 534 202 L 16 202 Z" fill="var(--theme-b-soft,#f9e1e8)" stroke="var(--bad,#b93227)" stroke-width="1.6"/>' +
      '<path d="M 40 182 Q 86 164 134 182 T 240 186 T 346 176 T 430 184" fill="none" stroke="var(--bad,#b93227)" stroke-width="1.8" opacity="0.7"/>' +
      /* Blastocyst outer circle + trophoblast cells */
      '<circle cx="220" cy="106" r="56" fill="var(--surface,#ffffff)" stroke="var(--ahl,#6238cc)" stroke-width="2.2"/>' +
      '<circle cx="220" cy="106" r="46" fill="var(--accent-soft,#dceff2)" stroke="var(--ahl,#6238cc)" stroke-width="1.2" stroke-dasharray="4 3"/>' +
      /* Inner cell mass cluster at top pole */
      '<g fill="var(--theme-a,#2650c2)" opacity="0.85" stroke="var(--surface,#ffffff)" stroke-width="1">' +
      '<circle cx="208" cy="74" r="8"/><circle cx="222" cy="72" r="8"/><circle cx="235" cy="76" r="8"/>' +
      '<circle cx="214" cy="86" r="8"/><circle cx="228" cy="86" r="8"/>' +
      '</g>' +
      /* Trophoblast invasive finger projections into endometrium */
      '<path d="M 186 150 C 194 166 206 166 212 156 C 218 168 232 168 238 156 C 244 164 256 162 258 148" fill="var(--ahl-soft,#eee9fb)" stroke="var(--ahl,#6238cc)" stroke-width="1.6"/>' +
      /* Leader lines and labels */
      '<g stroke="var(--ink-2,#364254)" stroke-width="1" stroke-dasharray="2 2">' +
      '<line x1="236" y1="74" x2="294" y2="46"/>' +
      '<line x1="274" y1="96" x2="294" y2="92"/>' +
      '<line x1="240" y1="122" x2="294" y2="128"/>' +
      '<line x1="340" y1="170" x2="340" y2="190"/>' +
      '</g>' +
      '<g font-size="10" fill="var(--ink,#101826)">' +
      '<text x="298" y="50" font-weight="700">' + l("icm") + '</text>' +
      '<text x="298" y="96" font-weight="700">' + l("troph") + '</text>' +
      '<text x="298" y="132" font-weight="700">' + l("cav") + '</text>' +
      '<text x="240" y="196" text-anchor="middle" font-weight="700">' + l("endo") + '</text>' +
      '</g></svg><figcaption>' + l("cap") + '</figcaption></figure>';
  }

  function cycleDataSvg(lang) {
    var T = {
      aria: {
        en: "Graph of blood concentrations of LH, FSH, oestradiol and progesterone across a 28-day human menstrual cycle",
        ja: "28日間のヒト月経周期におけるLH・FSH・エストラジオール・プロゲステロンの血中濃度変化のグラフ",
        zh: "人類 28 天月經週期內血液 LH、FSH、雌二醇與孕酮濃度變化的圖表"
      },
      xAxis: { en: "Day of menstrual cycle", ja: "月経周期の日数", zh: "月經週期天數" },
      yAxis: { en: "Relative blood concentration", ja: "血中濃度（相対値）", zh: "血液相對濃度" },
      fsh: { en: "FSH", ja: "FSH", zh: "FSH" },
      lh: { en: "LH", ja: "LH", zh: "LH" },
      oest: { en: "Oestradiol", ja: "エストラジオール", zh: "雌二醇" },
      prog: { en: "Progesterone", ja: "プロゲステロン", zh: "孕酮" },
      ovul: { en: "Ovulation", ja: "排卵", zh: "排卵" }
    };
    var l = function (k) { return T[k][lang] || T[k].en; };
    /* Plot x: day 0 = 56, day 28 = 448 (14 px/day). y: base = 186, top = 28 */
    return '<svg viewBox="0 0 475 248" width="100%" role="img" aria-label="' + l("aria") + '" style="max-width:520px;font-family:var(--font-body,sans-serif)">' +
      '<g stroke="var(--line,#d3dae5)" stroke-width="0.9">' +
      '<line x1="56" y1="146" x2="448" y2="146"/><line x1="56" y1="106" x2="448" y2="106"/><line x1="56" y1="66" x2="448" y2="66"/>' +
      '</g>' +
      '<line x1="252" y1="24" x2="252" y2="186" stroke="var(--muted,#566376)" stroke-width="1.2" stroke-dasharray="4 3"/>' +
      '<text x="256" y="34" font-size="10" fill="var(--muted,#566376)" font-weight="700">' + l("ovul") + ' (Day 14)</text>' +
      '<line x1="56" y1="186" x2="452" y2="186" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
      '<line x1="56" y1="186" x2="56" y2="24" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
      /* LH: low until day 12, sharp surge day 13-14 (x=238..252), low afterwards */
      '<path d="M 56 172 L 210 170 Q 228 164 238 118 L 246 36 L 254 114 Q 264 168 294 172 L 448 174" fill="none" stroke="var(--bad,#b93227)" stroke-width="2.4" stroke-linejoin="round"/>' +
      /* FSH: modest early rise, small peak at day 14, low luteal */
      '<path d="M 56 154 Q 112 146 168 158 Q 224 162 246 116 Q 264 162 322 168 L 448 160" fill="none" stroke="var(--theme-a,#2650c2)" stroke-width="2.1" stroke-dasharray="6 3"/>' +
      /* Oestradiol: low days 1-7, peaks at day 12-13 before LH surge, second moderate luteal rise */
      '<path d="M 56 178 Q 140 174 182 142 Q 218 82 232 76 Q 252 132 280 150 Q 336 118 378 128 Q 420 156 448 176" fill="none" stroke="var(--ahl,#6238cc)" stroke-width="2.3"/>' +
      /* Progesterone: very low follicular, rises sharply after ovulation days 15-22, drops by day 28 */
      '<path d="M 56 183 L 238 182 Q 266 176 294 116 Q 344 58 386 78 Q 420 116 448 180" fill="none" stroke="var(--good,#14724a)" stroke-width="2.4" stroke-dasharray="3 2"/>' +
      '<g font-size="10.5" fill="var(--ink,#101826)" text-anchor="middle">' +
      '<text x="56" y="201">0</text><text x="154" y="201">7</text><text x="252" y="201">14</text><text x="350" y="201">21</text><text x="448" y="201">28</text>' +
      '<text x="252" y="218" font-size="11">' + l("xAxis") + '</text>' +
      '</g>' +
      '<text x="16" y="105" font-size="10.5" text-anchor="middle" fill="var(--ink,#101826)" transform="rotate(-90 16 105)">' + l("yAxis") + '</text>' +
      '<g font-size="10.5" fill="var(--ink,#101826)">' +
      '<line x1="62" y1="236" x2="84" y2="236" stroke="var(--bad,#b93227)" stroke-width="2.4"/><text x="89" y="240">' + l("lh") + '</text>' +
      '<line x1="136" y1="236" x2="158" y2="236" stroke="var(--theme-a,#2650c2)" stroke-width="2.1" stroke-dasharray="6 3"/><text x="163" y="240">' + l("fsh") + '</text>' +
      '<line x1="216" y1="236" x2="238" y2="236" stroke="var(--ahl,#6238cc)" stroke-width="2.3"/><text x="243" y="240">' + l("oest") + '</text>' +
      '<line x1="336" y1="236" x2="358" y2="236" stroke="var(--good,#14724a)" stroke-width="2.4" stroke-dasharray="3 2"/><text x="363" y="240">' + l("prog") + '</text>' +
      '</g></svg>';
  }

  IB.registerTopic({
    id: "D3.1",
    slug: "d3-1",
    theme: "D",
    level: 3,
    ahlOnly: false,
    title: L("Reproduction", "生殖", "生殖"),
    guidingQuestions: [
      L("How does asexual or sexual reproduction exemplify themes of change or continuity?",
        "無性生殖や有性生殖は、変化あるいは連続性というテーマをどのように体現しているか。",
        "無性生殖或有性生殖如何體現「變化」或「連續性」的主題？"),
      L("What changes within organisms are required for reproduction?",
        "生殖を行うために、生物の体内ではどのような変化が必要か。",
        "生物體內需要發生甚麼變化才能進行生殖？")
    ],
    summary: L(
      "Asexual reproduction produces genetically identical clones rapidly by mitosis, whereas sexual reproduction uses meiosis and gamete fusion to maintain chromosome number while generating heritable variation. You learn human reproductive anatomy, hormonal control of the menstrual cycle and IVF, and flowering plant adaptations from insect pollination and self-incompatibility to seed dispersal and gibberellin-driven germination. At HL, you also trace GnRH-driven puberty, spermatogenesis versus oogenesis, polyspermy prevention, blastocyst implantation, hCG pregnancy tests, placental exchange, oxytocin-driven childbirth, and the evidence behind hormone replacement therapy (HRT).",
      "無性生殖は体細胞分裂によって遺伝的に同一のクローンを素早く増やしますが、有性生殖は減数分裂と配偶子の合体によって染色体数を保ちつつ遺伝的変異を生み出します。SLではヒトの生殖器構造、月経周期と体外受精 (IVF) のホルモン制御、虫媒花・自家不和合性・種子散布・ジベレリンによる発芽など被子植物の戦略を学びます。HLではさらに、GnRHによる思春期、精子形成と卵形成の比較、多精拒否、胚盤胞の着床、hCG妊娠検査、胎盤での物質交換、オキシトシンによる分娩、そしてホルモン補充療法 (HRT) の科学的評価まで深く理解します。",
      "無性生殖透過有絲分裂迅速產生遺傳相同的無性繁殖系，而有性生殖則透過減數分裂及配子融合維持染色體數目並產生可遺傳變異。SL 涵蓋人類生殖系統構造、月經週期與體外受精 (IVF) 的激素調控，以及開花植物從蟲媒授粉、自交不親和性到種子傳播與赤黴素驅動萌發的適應。在 HL 中，你更會深入學習 GnRH 啟動的青春期、精子發生與卵子發生的比較、防止多精受精機制、囊胚著床、hCG 驗孕、胎盤物質交換、催產素正反饋分娩，以及荷爾蒙補充療法 (HRT) 的科學證據評估。"
    ),

    sections: [
      {
        ref: "D3.1.1–2",
        ahl: false,
        heading: L("Sexual vs asexual reproduction and the sexual life cycle", "有性生殖と無性生殖、および有性生活環", "有性生殖與無性生殖及有性生命週期"),
        body: L(
          "<p>Living organisms reproduce either <strong>asexually</strong> (continuity of exact traits) or <strong>sexually</strong> (generating heritable change). Comparing both strategies (<strong>D3.1.1</strong>):</p>" +
          "<table>" +
          "<tr><th>Feature</th><th>Asexual reproduction</th><th>Sexual reproduction</th></tr>" +
          "<tr><td><strong>Parents &amp; gametes</strong></td><td>One parent; no gamete fusion</td><td>Two parents (or self-fertilising hermaphrodite); fusion of haploid gametes</td></tr>" +
          "<tr><td><strong>Cell division</strong></td><td>Mitosis only</td><td>Meiosis to form gametes, then mitosis after fertilisation</td></tr>" +
          "<tr><td><strong>Offspring genetics</strong></td><td>Genetically identical clones (except rare mutations)</td><td>Genetically varied combinations of maternal and paternal alleles</td></tr>" +
          "<tr><td><strong>Costs &amp; speed</strong></td><td>Rapid, low energy cost, no mate required</td><td>High energy/time cost to produce gametes, find mates or attract pollinators</td></tr>" +
          "<tr><td><strong>Evolutionary outcome</strong></td><td>Advantageous in stable environments; vulnerable if conditions or diseases change</td><td>Variation improves long-term adaptability and survival under natural selection</td></tr>" +
          "</table>" +
          "<p>In the <strong>sexual life cycle (D3.1.2)</strong>, adults are typically <strong>diploid (2n)</strong> with two sets of homologous chromosomes. <strong>Meiosis</strong> halves the chromosome number to produce <strong>haploid (n) gametes</strong> while creating new allele combinations through crossing over and random orientation (D2.1). At <strong>fertilisation</strong>, two haploid nuclei fuse to form a <strong>diploid (2n) zygote</strong>, keeping chromosome number constant across generations.</p>",
          "<p>生物は、形質をそのまま受け継ぐ<strong>無性生殖 (asexual reproduction)</strong>、または遺伝的な変化を生み出す<strong>有性生殖 (sexual reproduction)</strong> によって繁殖します（<strong>D3.1.1</strong>）。</p>" +
          "<table>" +
          "<tr><th>特徴</th><th>無性生殖</th><th>有性生殖</th></tr>" +
          "<tr><td><strong>親と配偶子</strong></td><td>親は1個体、配偶子の合体なし</td><td>通常2個体（または雌雄同体の自家受精）、半数体の配偶子が合体</td></tr>" +
          "<tr><td><strong>細胞分裂</strong></td><td>体細胞分裂のみ</td><td>減数分裂で配偶子を作り、受精後は体細胞分裂で発生</td></tr>" +
          "<tr><td><strong>子の遺伝構成</strong></td><td>まれな突然変異を除き遺伝的に同一のクローン</td><td>両親の対立遺伝子が組み合わさった多様な遺伝構成</td></tr>" +
          "<tr><td><strong>コストと速さ</strong></td><td>速くエネルギー効率が高い。相手を探す必要がない</td><td>配偶子形成・求愛・受粉媒介者誘引などに大きなエネルギーと時間が必要</td></tr>" +
          "<tr><td><strong>進化的利点・欠点</strong></td><td>安定した環境では有利だが、環境変化や感染症に一斉に弱い</td><td>変異により自然選択のもとで長期的な適応と生存に有利</td></tr>" +
          "</table>" +
          "<p><strong>有性生活環 (D3.1.2)</strong> では、成体は通常2組の相同染色体をもつ<strong>複相 (diploid, 2n)</strong> です。<strong>減数分裂 (meiosis)</strong> が染色体数を半減させて<strong>単相 (haploid, n) の配偶子</strong>を作り（乗換えと独立分配により変異も生じる）、<strong>受精 (fertilisation)</strong> によって2つの単相の核が合体し、再び<strong>複相 (2n) の接合子</strong>となって世代間の染色体数を一定に保ちます。</p>",
          "<p>生物透過<strong>無性生殖 (asexual reproduction)</strong> 延續相同性狀，或透過<strong>有性生殖 (sexual reproduction)</strong> 產生可遺傳變異（<strong>D3.1.1</strong>）：</p>" +
          "<table>" +
          "<tr><th>特徵</th><th>無性生殖</th><th>有性生殖</th></tr>" +
          "<tr><td><strong>親代與配子</strong></td><td>單一親本；不涉及配子融合</td><td>通常兩個親本（或自交雌雄同體）；單倍體配子融合</td></tr>" +
          "<tr><td><strong>細胞分裂</strong></td><td>僅有絲分裂</td><td>經減數分裂形成配子，受精後進行有絲分裂</td></tr>" +
          "<tr><td><strong>後代遺傳</strong></td><td>遺傳上相同的無性繁殖系（除罕見突變外）</td><td>具有雙親等位基因重新組合的遺傳變異</td></tr>" +
          "<tr><td><strong>能量與速度</strong></td><td>繁殖迅速、耗能低、無需尋找配偶</td><td>製造配子、尋找配偶或吸引傳粉者需較高能量與時間成本</td></tr>" +
          "<tr><td><strong>演化結果</strong></td><td>在穩定環境中具優勢；但環境劇變或遇疫病時整群脆弱</td><td>遺傳變異提高物種在自然選擇下的長期適應與存活機會</td></tr>" +
          "</table>" +
          "<p>在<strong>有性生命週期 (D3.1.2)</strong> 中，成體通常為帶有兩套同源染色體的<strong>二倍體 (2n)</strong>。<strong>減數分裂 (meiosis)</strong> 把染色體數目減半形成<strong>單倍體 (n) 配子</strong>，並藉互換與隨機排列產生新等位基因組合；<strong>受精 (fertilisation)</strong> 時兩個單倍體細胞核融合恢復<strong>二倍體 (2n) 受精卵</strong>，使世代間染色體數目維持恆定。</p>"
        )
      },
      {
        ref: "D3.1.3",
        ahl: false,
        heading: L("Male and female gametes in animals and plants", "動物と植物における雄性配偶子と雌性配偶子の違い", "動植物中雄性與雌性配子的差異"),
        body: L(
          "<p>Across sexually reproducing <strong>animals and plants</strong>, biological sex is defined by gamete size and investment (anisogamy):</p>" +
          "<table>" +
          "<tr><th>Property</th><th>Male gametes</th><th>Female gametes</th></tr>" +
          "<tr><td><strong>Size &amp; cytoplasm</strong></td><td><strong>Small</strong> with minimal cytoplasm</td><td><strong>Large</strong> with abundant cytoplasm and organelles</td></tr>" +
          "<tr><td><strong>Energy reserves</strong></td><td>Minimal internal food stores (animals rely on external semen fructose; plant pollen uses brief stored sugars)</td><td>Rich <strong>food/energy reserves</strong> (lipid yolk and proteins in animal ova; endosperm/cotyledon nutrients supporting embryo in plant ovules/seeds)</td></tr>" +
          "<tr><td><strong>Motility</strong></td><td><strong>Animals:</strong> motile (flagellum driven by mitochondria). <strong>Flowering plants:</strong> non-motile male nuclei carried inside a growing pollen tube</td><td><strong>Non-motile</strong> in both animals and plants (animal ova moved by oviduct cilia/peristalsis; plant egg cell remains inside the ovule)</td></tr>" +
          "<tr><td><strong>Numbers produced</strong></td><td><strong>Very large numbers</strong> (millions of sperm per ejaculation; thousands of pollen grains per anther) to offset high loss</td><td><strong>Very few</strong> (typically 1 ovum per human cycle; limited number of ovules per ovary)</td></tr>" +
          "</table>",
          "<p>有性生殖を行う<strong>動物と植物</strong>では、雌雄は配偶子の大きさと栄養投資の違いで区別されます。</p>" +
          "<table>" +
          "<tr><th>性質</th><th>雄性配偶子（精子・花粉内の精細胞）</th><th>雌性配偶子（卵・卵細胞）</th></tr>" +
          "<tr><td><strong>大きさと細胞質</strong></td><td><strong>小さい</strong>（細胞質が極めて少ない）</td><td><strong>大きい</strong>（豊かな細胞質と細胞小器官をもつ）</td></tr>" +
          "<tr><td><strong>エネルギー貯蔵</strong></td><td>内部の栄養貯蔵はごくわずか（動物では精液の果糖に依存）</td><td>豊富な<strong>栄養貯蔵</strong>をもつ（動物卵の卵黄、植物胚珠・種子で胚を支える養分）</td></tr>" +
          "<tr><td><strong>運動性</strong></td><td><strong>動物：</strong>鞭毛とミトコンドリアにより運動性がある。<strong>被子植物：</strong>運動性はなく花粉管で運ばれる</td><td>動物・植物ともに<strong>非運動性</strong>（動物の卵は輸卵管の線毛などで運ばれ、植物の卵細胞は胚珠内に留まる）</td></tr>" +
          "<tr><td><strong>産生数</strong></td><td>到達確率の低さを補うため<strong>極めて多数</strong>（数千万〜数億個の精子、多数の花粉）</td><td><strong>ごく少数</strong>（ヒトでは通常1周期に1個、植物でも子房内の胚珠数に限られる）</td></tr>" +
          "</table>",
          "<p>在行有性生殖的<strong>動物和植物</strong>中，雄性與雌性根據配子的體積與營養投資來區分：</p>" +
          "<table>" +
          "<tr><th>特徵</th><th>雄性配子</th><th>雌性配子</th></tr>" +
          "<tr><td><strong>大小與細胞質</strong></td><td><strong>體積小</strong>，細胞質極少</td><td><strong>體積大</strong>，含豐富細胞質與細胞器</td></tr>" +
          "<tr><td><strong>能量儲備</strong></td><td>體內養分儲備極少（動物精子依賴精液果糖）</td><td>富含<strong>能量與營養儲備</strong>（動物卵含卵黃脂質與蛋白質；植物胚珠內為受精後發育提供養分）</td></tr>" +
          "<tr><td><strong>運動能力</strong></td><td><strong>動物：</strong>具鞭毛及線粒體可主動游動。<strong>開花植物：</strong>雄核不具鞭毛，由花粉管輸送至胚珠</td><td>動植物皆為<strong>不能主動移動</strong>（動物卵子靠輸卵管纖毛與蠕動推送；植物卵細胞留在胚珠內）</td></tr>" +
          "<tr><td><strong>產生數目</strong></td><td><strong>數量龐大</strong>（每次射精數千萬至數億精子；花藥產生大量花粉粒），以彌補極高損耗率</td><td><strong>數量極少</strong>（人類每週期通常釋出 1 枚卵母細胞；每朵花子房只含有限數目胚珠）</td></tr>" +
          "</table>"
        )
      },
      {
        ref: "D3.1.4",
        ahl: false,
        heading: L("Anatomy of the human male and female reproductive systems", "ヒトの男性および女性生殖器の解剖", "人類男性與女性生殖系統構造"),
        body: L(
          "<p>You must be able to draw or label diagrams of both human reproductive systems and state the function of every structure below.</p>" +
          "<p><strong>Male reproductive system:</strong></p>" +
          "<ul>" +
          "<li><strong>Testis (plural: testes):</strong> produces haploid sperm by meiosis and secretes the steroid hormone testosterone.</li>" +
          "<li><strong>Scrotum:</strong> external sac holding the testes ~2–3 °C below core body temperature—the optimum temperature for spermatogenesis.</li>" +
          "<li><strong>Epididymis:</strong> coiled tube alongside each testis where sperm gain motility and are stored until ejaculation.</li>" +
          "<li><strong>Sperm duct (vas deferens):</strong> muscular tube transporting sperm from the epididymis up over the bladder to the urethra.</li>" +
          "<li><strong>Seminal vesicle:</strong> paired gland adding alkaline fluid rich in <strong>fructose</strong> (ATP fuel for sperm) and mucus.</li>" +
          "<li><strong>Prostate gland:</strong> gland surrounding the upper urethra that secretes alkaline fluid (neutralising acidic vaginal/urethral fluids) and enzymes that activate sperm.</li>" +
          "<li><strong>Urethra:</strong> tube passing through the penis that conducts either urine or semen to the outside (never simultaneously).</li>" +
          "<li><strong>Penis with erectile tissue:</strong> organ for copulation; spongy <strong>erectile tissue</strong> fills with blood during sexual arousal, stiffening the penis to deposit semen inside the vagina.</li>" +
          "</ul>" +
          maleSvg("en") +
          "<p><strong>Female reproductive system:</strong></p>" +
          "<ul>" +
          "<li><strong>Ovary (plural: ovaries):</strong> produces oocytes (eggs) within follicles and secretes the hormones oestradiol and progesterone.</li>" +
          "<li><strong>Oviduct (fallopian tube):</strong> ciliated muscular tube catching the released egg; the normal site of <strong>fertilisation</strong>, sweeping the zygote towards the uterus.</li>" +
          "<li><strong>Uterus:</strong> hollow pear-shaped organ with a thick smooth-muscle wall (myometrium) and blood-rich inner lining (<strong>endometrium</strong>) where an embryo implants and the foetus develops.</li>" +
          "<li><strong>Cervix:</strong> narrow muscular ring separating the uterus from the vagina; secretes mucus that thins around ovulation to admit sperm and dilates during childbirth.</li>" +
          "<li><strong>Vagina:</strong> elastic muscular canal receiving the penis during copulation and forming the birth canal.</li>" +
          "<li><strong>Vulva:</strong> external female genitalia (labia and urethral/vaginal openings) protecting the internal reproductive tract.</li>" +
          "</ul>" +
          femaleSvg("en"),
          "<p>男女それぞれの生殖器の図を描画・ラベル付けし、各器官の働きを説明できなければなりません。</p>" +
          "<p><strong>男性生殖器：</strong></p>" +
          "<ul>" +
          "<li><strong>精巣 (testis)：</strong>減数分裂によって精子を作り、ステロイドホルモンのテストステロンを分泌する。</li>" +
          "<li><strong>陰嚢 (scrotum)：</strong>精巣を体外に包み、精子形成に適した深部体温より約2〜3 °C低い温度に保つ。</li>" +
          "<li><strong>精巣上体 (epididymis)：</strong>精巣に接するコイル状の管で、精子が運動能力を獲得し射精まで貯蔵される。</li>" +
          "<li><strong>輸精管 (sperm duct / vas deferens)：</strong>精巣上体から膀胱の上を通って尿道へ精子を運ぶ筋性の管。</li>" +
          "<li><strong>精嚢 (seminal vesicle)：</strong>精子のエネルギー源である<strong>果糖 (fructose)</strong> や粘液を含むアルカリ性分泌液を加える。</li>" +
          "<li><strong>前立腺 (prostate gland)：</strong>尿道の上部を取り囲み、酸を中和するアルカリ性液や精子を活性化する成分を分泌する。</li>" +
          "<li><strong>尿道 (urethra)：</strong>陰茎を貫き、尿または精液を体外へ排出する管（同時には流れない）。</li>" +
          "<li><strong>勃起組織を含む陰茎 (penis with erectile tissue)：</strong>交接器官。海綿状の<strong>勃起組織</strong>に血液が充満して硬化し、膣内へ精液を送り込む。</li>" +
          "</ul>" +
          maleSvg("ja") +
          "<p><strong>女性生殖器：</strong></p>" +
          "<ul>" +
          "<li><strong>卵巣 (ovary)：</strong>卵胞内で卵母細胞（卵）を育て、エストラジオールとプロゲステロンを分泌する。</li>" +
          "<li><strong>輸卵管 (oviduct)：</strong>排卵された卵を受け取り、線毛と蠕動で子宮へ運ぶ管。<strong>受精の場</strong>である。</li>" +
          "<li><strong>子宮 (uterus)：</strong>厚い平滑筋層（子宮筋層）と血管に富む<strong>子宮内膜 (endometrium)</strong> をもち、胚が着床して胎児が育つ。</li>" +
          "<li><strong>子宮頸部 (cervix)：</strong>子宮と膣を隔てる筋性のくびれ。排卵期に粘液が変化して精子を通し、出産時に開く。</li>" +
          "<li><strong>膣 (vagina)：</strong>陰茎を受け入れ、出産時には産道となる伸縮性の筋管。</li>" +
          "<li><strong>外陰部 (vulva)：</strong>膣口や尿道口を保護する女性の外部生殖器。</li>" +
          "</ul>" +
          femaleSvg("ja"),
          "<p>你必須能繪畫或標註人類男女生殖系統的構造圖，並說明以下每個結構的功能。</p>" +
          "<p><strong>男性生殖系統：</strong></p>" +
          "<ul>" +
          "<li><strong>睪丸 (testis)：</strong>經減數分裂產生單倍體精子，並分泌類固醇激素睪酮。</li>" +
          "<li><strong>陰囊 (scrotum)：</strong>位於體外的囊袋，使睪丸保持比核心體溫低約 2–3 °C 的溫度，最適合精子生成。</li>" +
          "<li><strong>附睪 (epididymis)：</strong>緊貼睪丸的盤曲管道，供精子成熟並獲得運動能力及暫時儲存。</li>" +
          "<li><strong>輸精管 (sperm duct / vas deferens)：</strong>肌肉管，把精子由附睪經膀胱上方輸送至尿道。</li>" +
          "<li><strong>精囊 (seminal vesicle)：</strong>成對腺體，分泌富含<strong>果糖 (fructose)</strong>（供精子產生 ATP）及黏液的鹼性液體。</li>" +
          "<li><strong>前列腺 (prostate gland)：</strong>包圍尿道上端的腺體，分泌鹼性液體中和酸性並活化精子。</li>" +
          "<li><strong>尿道 (urethra)：</strong>貫穿陰莖的管道，分別負責把尿液或精液排出體外（不同時進行）。</li>" +
          "<li><strong>含勃起組織的陰莖 (penis with erectile tissue)：</strong>交配器官；性興奮時海綿狀<strong>勃起組織</strong>充血變硬，把精液送入陰道內。</li>" +
          "</ul>" +
          maleSvg("zh") +
          "<p><strong>女性生殖系統：</strong></p>" +
          "<ul>" +
          "<li><strong>卵巢 (ovary)：</strong>在卵泡內產生卵母細胞（卵子），並分泌雌二醇與孕酮。</li>" +
          "<li><strong>輸卵管 (oviduct)：</strong>具纖毛的肌肉管道，承接排出的卵子；是正常的<strong>受精地點</strong>，並把受精卵推往子宮。</li>" +
          "<li><strong>子宮 (uterus)：</strong>梨形中空器官，外層為厚平滑肌（子宮肌層），內襯血管豐富的<strong>子宮內膜 (endometrium)</strong>，供胚胎著床和胎兒發育。</li>" +
          "<li><strong>子宮頸 (cervix)：</strong>分隔子宮與陰道的狹窄肌肉環；排卵期分泌較稀黏液讓精子通過，分娩時擴張。</li>" +
          "<li><strong>陰道 (vagina)：</strong>具彈性的肌肉管道，交配時容納陰莖並作為產道。</li>" +
          "<li><strong>外陰 (vulva)：</strong>女性外生殖器（陰唇與尿道／陰道開口），保護內部生殖道。</li>" +
          "</ul>" +
          femaleSvg("zh")
        ),
        examTip: L(
          "In IB anatomy questions, remember that the scrotum keeps testes slightly below core body temperature (~34–35 °C) for sperm development, and that human fertilisation occurs in the oviduct, NOT the uterus.",
          "頻出ポイント：陰嚢は精巣を体幹より低い約34〜35 °Cに保ち、ヒトの受精は子宮ではなく輸卵管 (oviduct) で起こります。",
          "考試要點：陰囊把睪丸保持在略低於體溫（約 34–35 °C）以利精子發育；人類受精發生在輸卵管 (oviduct)，而非子宮。"
        )
      },
      {
        ref: "D3.1.5–7",
        ahl: false,
        heading: L("Menstrual cycles, human fertilisation and IVF", "月経周期、ヒトの受精および体外受精 (IVF)", "月經週期、人類受精與體外受精 (IVF)"),
        body: L(
          "<p>The human <strong>menstrual cycle</strong> (~28 days) coordinates two linked cycles—the <strong>ovarian cycle</strong> (follicle development and ovulation) and the <strong>uterine cycle</strong> (shedding and rebuilding of the endometrium)—using four key hormones (<strong>D3.1.5</strong>):</p>" +
          "<ol>" +
          "<li><strong>Follicular phase (days 1–13):</strong> <strong>menstruation</strong> (days 1–5) sheds the old endometrium when progesterone and oestradiol fall. The anterior pituitary secretes <strong>FSH (follicle-stimulating hormone)</strong>, stimulating several ovarian follicles to grow and secrete <strong>oestradiol (oestrogen)</strong>. Rising oestradiol stimulates mitosis to repair and thicken the endometrium and initially suppresses FSH/LH via <strong>negative feedback</strong>.</li>" +
          "<li><strong>Ovulation (~day 14):</strong> once a dominant follicle raises <strong>oestradiol above a high threshold</strong>, feedback on the hypothalamus/pituitary flips to <strong>positive feedback</strong>, triggering a sharp <strong>LH (luteinising hormone) surge</strong> (and smaller FSH spike). The LH surge causes the mature follicle to rupture and release the egg into the oviduct (<strong>ovulation</strong>).</li>" +
          "<li><strong>Luteal phase (days 15–28):</strong> LH transforms the ruptured follicle into the <strong>corpus luteum</strong>, which secretes large amounts of <strong>progesterone</strong> and moderate oestradiol. Progesterone maintains a thick, glandular, vascularised endometrium for implantation and exerts <strong>negative feedback</strong> inhibiting FSH and LH so no new follicle develops.</li>" +
          "<li><strong>If no fertilisation occurs:</strong> the corpus luteum degenerates (~day 24–26), progesterone and oestradiol plummet, spiral arteries constrict, and the endometrium sheds as menstruation begins Day 1 of the next cycle.</li>" +
          "</ol>" +
          "<p><strong>Human fertilisation (D3.1.6):</strong> if sexual intercourse occurs near ovulation, motile sperm swim through the cervix and uterus into the <strong>oviduct</strong>. Fusion of one haploid sperm nucleus (<em>n</em> = 23) with the haploid egg nucleus (<em>n</em> = 23) produces a diploid zygote (2<em>n</em> = 46).</p>" +
          "<p><strong>Hormones in in vitro fertilisation — IVF (D3.1.7):</strong> IVF helps couples conceive when natural fertilisation or implantation fails:</p>" +
          "<ul>" +
          "<li><strong>Down-regulation:</strong> a GnRH agonist/antagonist halts the patient's own FSH/LH cycle so clinicians control timing precisely.</li>" +
          "<li><strong>Superovulation:</strong> daily injections of <strong>FSH</strong> stimulate many follicles to mature simultaneously rather than one.</li>" +
          "<li><strong>Final maturation &amp; egg collection:</strong> an <strong>LH/hCG</strong> injection triggers final egg maturation; mature eggs are aspirated from the ovaries and mixed with sperm in a culture dish (external fertilisation).</li>" +
          "<li><strong>Endometrial preparation:</strong> <strong>oestradiol and progesterone</strong> are given to thicken and maintain the endometrium before transferring selected embryos into the uterus.</li>" +
          "</ul>" +
          "<p>Use Tab 1 of the interactive below to scrub through Days 1–28 of the menstrual cycle, compare feedback loops, and trace hormone levels during IVF.</p>",
          "<p>ヒトの<strong>月経周期</strong>（約28日）は、<strong>卵巣周期</strong>（卵胞の成長と排卵）と<strong>子宮周期</strong>（子宮内膜の剥離と増殖）を4つの主要ホルモンで統合しています（<strong>D3.1.5</strong>）。</p>" +
          "<ol>" +
          "<li><strong>卵胞期（1〜13日目）：</strong>プロゲステロンとエストラジオールの低下により<strong>月経</strong>（1〜5日目）が起こり古い内膜が剥がれます。脳下垂体前葉から分泌される <strong>FSH（卵胞刺激ホルモン）</strong>が卵胞の成長と<strong>エストラジオール (oestradiol)</strong> 分泌を促します。エストラジオールは子宮内膜を再構築して厚くするとともに、低〜中等度では <strong>負のフィードバック</strong>でFSH・LHを抑えます。</li>" +
          "<li><strong>排卵（約14日目）：</strong>発育した卵胞が<strong>エストラジオールを高濃度閾値以上</strong>に高めると、<strong>正のフィードバック</strong>へ切り替わり、脳下垂体から急激な <strong>LH（黄体形成ホルモン）サージ</strong>（とFSHの小ピーク）が起こります。このLHサージにより成熟卵胞が破裂して輸卵管へ卵が放出されます（<strong>排卵</strong>）。</li>" +
          "<li><strong>黄体期（15〜28日目）：</strong>LHの作用で排卵後の卵胞は<strong>黄体 (corpus luteum)</strong> に変化し、多量の<strong>プロゲステロン (progesterone)</strong> と適量のエストラジオールを分泌します。プロゲステロンは血管に富む厚い子宮内膜を着床に備えて維持し、<strong>負のフィードバック</strong>によってFSHとLHを抑制して新たな卵胞発育を防ぎます。</li>" +
          "<li><strong>受精しない場合：</strong>黄体が退縮するとプロゲステロンとエストラジオールが急落し、子宮内膜が剥がれて次の周期の月経が始まります。</li>" +
          "</ol>" +
          "<p><strong>ヒトの受精 (D3.1.6)：</strong>排卵期に精子が子宮頸部と子宮を通って<strong>輸卵管</strong>へ泳ぎ着くと、単相の精子核（<em>n</em> = 23）と卵核（<em>n</em> = 23）が合体して複相の接合子（2<em>n</em> = 46）ができます。</p>" +
          "<p><strong>体外受精 (IVF) におけるホルモン利用 (D3.1.7)：</strong></p>" +
          "<ul>" +
          "<li><strong>ダウンレギュレーション：</strong>GnRH関連薬で患者自身のFSH/LH周期を一時停止し、医師が排卵時期を完全に制御します。</li>" +
          "<li><strong>過排卵誘発：</strong>連日の <strong>FSH</strong> 注射で複数の卵胞を同時に成熟させます。</li>" +
          "<li><strong>最終成熟と採卵：</strong><strong>LH/hCG</strong> 注射後に卵子を採取し、培養皿内で体外受精させます。</li>" +
          "<li><strong>子宮内膜の準備：</strong>胚移植に先立ち、<strong>エストラジオールとプロゲステロン</strong>を投与して着床に適した子宮内膜を作ります。</li>" +
          "</ul>" +
          "<p>下のインタラクティブ（タブ1）で月経周期の1〜28日目を動かし、フィードバック機構とIVFのホルモン推移を確認しましょう。</p>",
          "<p>人類的<strong>月經週期</strong>（約 28 天）透過四種核心激素協調<strong>卵巢週期</strong>（卵泡發育與排卵）與<strong>子宮週期</strong>（子宮內膜脫落與重建）（<strong>D3.1.5</strong>）：</p>" +
          "<ol>" +
          "<li><strong>卵泡期（第 1–13 天）：</strong>孕酮與雌二醇下降觸發<strong>月經</strong>（第 1–5 天），舊內膜脫落。垂體前葉分泌 <strong>FSH（促卵泡激素）</strong>刺激卵泡發育並分泌<strong>雌二醇 (oestradiol)</strong>。雌二醇促進子宮內膜有絲分裂增厚，並在低至中等濃度時以<strong>負反饋</strong>抑制 FSH 與 LH。</li>" +
          "<li><strong>排卵（約第 14 天）：</strong>當成熟卵泡使<strong>雌二醇升破高閾值</strong>時，對下丘腦與垂體的作用逆轉為<strong>正反饋</strong>，引發急劇的 <strong>LH（黃體生成素）高峰</strong>（及較小的 FSH 峰），使成熟卵泡破裂並排出卵子進入輸卵管（<strong>排卵</strong>）。</li>" +
          "<li><strong>黃體期（第 15–28 天）：</strong>LH 使破裂的卵泡轉化為<strong>黃體 (corpus luteum)</strong>，分泌大量<strong>孕酮 (progesterone)</strong> 及適量雌二醇。孕酮維持厚實、富含腺體與血管的子宮內膜以備著床，並以<strong>負反饋</strong>抑制 FSH 與 LH，防止新卵泡發育。</li>" +
          "<li><strong>若無受精：</strong>黃體退化，孕酮與雌二醇驟降，子宮內膜剝落，展開下一週期第 1 天的月經。</li>" +
          "</ol>" +
          "<p><strong>人類受精 (D3.1.6)：</strong>精子經子宮頸和子宮游入<strong>輸卵管</strong>，一個單倍體精子核（<em>n</em> = 23）與單倍體卵細胞核（<em>n</em> = 23）融合，恢復二倍體受精卵（2<em>n</em> = 46）。</p>" +
          "<p><strong>體外受精 (IVF) 中的激素運用 (D3.1.7)：</strong></p>" +
          "<ul>" +
          "<li><strong>下調抑製：</strong>使用藥物暫停患者自身的 FSH/LH 週期，由醫療團隊精確控制時間。</li>" +
          "<li><strong>超數排卵：</strong>每日注射高劑量 <strong>FSH</strong>，促使多個卵泡同時成熟。</li>" +
          "<li><strong>最終成熟與取卵：</strong>注射 <strong>LH/hCG</strong> 促成熟後取出卵子，於培養皿內與精子進行體外受精。</li>" +
          "<li><strong>內膜準備與移植：</strong>補充<strong>雌二醇與孕酮</strong>使子宮內膜增厚並維持分泌狀態，再把篩選後的胚胎植入子宮。</li>" +
          "</ul>" +
          "<p>使用下方互動工具的分頁 1，滑動查看第 1–28 天的激素變化、反饋迴路與 IVF 流程。</p>"
        ),
        widget: "reproduction-cycles",
        widgetOptions: { tab: 0 },
        deeperTitle: L("Go deeper: menstrual hormone feedback loops & IVF hormone roles", "もっと深く: 月経ホルモンのフィードバックとIVFのホルモン", "深入探討：月經激素反饋迴路與 IVF 激素作用"),
        deeper: L(
          "<p><strong>The feedback switch that students often miss:</strong> Why does oestradiol <em>inhibit</em> FSH/LH on Day 6 but <em>trigger</em> the LH surge on Day 13? At low to moderate concentrations, oestradiol exerts <strong>negative feedback</strong> on the hypothalamus and anterior pituitary. However, when a mature Graafian follicle sustains high oestradiol levels for ~48 hours, it switches to <strong>positive feedback</strong>, sensitising the anterior pituitary to GnRH and driving the massive <strong>LH surge</strong>.</p>" +
          "<table>" +
          "<tr><th>Hormone</th><th>Source</th><th>Main targets &amp; effects</th><th>Feedback effect</th></tr>" +
          "<tr><td><strong>FSH</strong></td><td>Anterior pituitary</td><td>Stimulates ovarian follicle growth &amp; oestradiol secretion</td><td>Stimulates oestradiol; inhibited by rising oestradiol/progesterone</td></tr>" +
          "<tr><td><strong>Oestradiol</strong></td><td>Developing follicle (&amp; corpus luteum)</td><td>Repairs &amp; thickens endometrium; thins cervical mucus</td><td>Negative at low levels; <strong>positive feedback</strong> at high threshold → LH surge</td></tr>" +
          "<tr><td><strong>LH</strong></td><td>Anterior pituitary</td><td>LH surge triggers ovulation; forms &amp; maintains corpus luteum</td><td>Suppressed after ovulation by high progesterone</td></tr>" +
          "<tr><td><strong>Progesterone</strong></td><td>Corpus luteum (&amp; placenta)</td><td>Maintains vascularised endometrium; inhibits uterine contractions</td><td>Strong <strong>negative feedback</strong> on GnRH, FSH &amp; LH</td></tr>" +
          "</table>" +
          "<div class=\"note\">In IVF, examiners look for three distinct hormone steps: (1) down-regulation of natural cycle, (2) <strong>FSH</strong> for superovulation of multiple follicles, and (3) <strong>progesterone</strong> (often with oestradiol) to sustain the endometrium after embryo transfer.</div>",
          "<p><strong>見落としやすいフィードバックの切り替え：</strong>なぜエストラジオールは6日目にはFSH/LHを抑え、13日目にはLHサージを引き起こすのでしょうか？低〜中等度では視床下部・前葉への<strong>負のフィードバック</strong>が働きますが、成熟卵胞が約48時間高いエストラジオール濃度を維持すると<strong>正のフィードバック</strong>へ切り替わり、下垂体の感受性を高めて急激な <strong>LHサージ</strong> を起こします。</p>" +
          "<table>" +
          "<tr><th>ホルモン</th><th>分泌部位</th><th>主な標的と作用</th><th>フィードバック作用</th></tr>" +
          "<tr><td><strong>FSH</strong></td><td>脳下垂体前葉</td><td>卵胞発育とエストラジオール分泌の促進</td><td>エストラジオール産生を促し、高濃度の性ホルモンで抑制</td></tr>" +
          "<tr><td><strong>エストラジオール</strong></td><td>発育中の卵胞（および黄体）</td><td>子宮内膜の修復と肥厚、頸管粘液の変化</td><td>低濃度では負、高閾値持続で<strong>正のフィードバック</strong>→LHサージ</td></tr>" +
          "<tr><td><strong>LH</strong></td><td>脳下垂体前葉</td><td>LHサージで排卵を誘発、黄体の形成と維持</td><td>排卵後は高濃度のプロゲステロンで抑制</td></tr>" +
          "<tr><td><strong>プロゲステロン</strong></td><td>黄体（および胎盤）</td><td>血管に富む子宮内膜の維持、子宮筋収縮の抑制</td><td>GnRH・FSH・LHに対する強い<strong>負のフィードバック</strong></td></tr>" +
          "</table>" +
          "<div class=\"note\">IVFの記述では、(1) 自然周期の抑制、(2) 複数卵胞を育てる <strong>FSH</strong>（過排卵誘発）、(3) 胚移植後に内膜を維持する<strong>プロゲステロン</strong>（およびエストラジオール）を明確に書き分けましょう。</div>",
          "<p><strong>常被忽略的反饋切換機制：</strong>為何雌二醇在第 6 天抑制 FSH/LH，卻在第 13 天觸發 LH 高峰？在低至中等濃度時，雌二醇對下丘腦和垂體前葉施行<strong>負反饋</strong>；但當成熟卵泡持續維持高雌二醇約 48 小時，便會切換為<strong>正反饋</strong>，提高垂體對 GnRH 的敏感度，促成急劇的 <strong>LH 高峰</strong>。</p>" +
          "<table>" +
          "<tr><th>激素</th><th>分泌來源</th><th>主要靶組織與效應</th><th>反饋效應</th></tr>" +
          "<tr><td><strong>FSH</strong></td><td>垂體前葉</td><td>刺激卵泡發育及雌二醇分泌</td><td>促進雌二醇分泌；受升高的雌二醇與孕酮抑制</td></tr>" +
          "<tr><td><strong>雌二醇</strong></td><td>發育中的卵泡（及黃體）</td><td>修復及增厚子宮內膜；使宮頸黏液變稀</td><td>低濃度呈負反饋；持續高閾值時呈<strong>正反饋</strong> → LH 高峰</td></tr>" +
          "<tr><td><strong>LH</strong></td><td>垂體前葉</td><td>LH 高峰觸發排卵；形成並維持黃體</td><td>排卵後受高孕酮抑制</td></tr>" +
          "<tr><td><strong>孕酮</strong></td><td>黃體（及胎盤）</td><td>維持富含血管的子宮內膜；抑制子宮收縮</td><td>對 GnRH、FSH 與 LH 施行強力<strong>負反饋</strong></td></tr>" +
          "</table>" +
          "<div class=\"note\">在 IVF 題目中，評分重點包括：(1) 抑制自然週期；(2) 注射 <strong>FSH</strong> 誘發多卵泡成熟（超數排卵）；(3) 胚胎移植前後給予<strong>孕酮</strong>（常配雌二醇）維持子宮內膜。</div>"
        ),
        examTip: L(
          "Always name the LH surge as the immediate trigger of ovulation, and link falling progesterone at ~day 28 to menstruation.",
          "排卵の直接の引き金は必ず「LHサージ」、28日目頃の月経開始は「プロゲステロンの急減」と結び付けて答えましょう。",
          "務必寫明「LH 高峰」直接觸發排卵，並把約第 28 天的月經歸因於「孕酮下降」。"
        )
      },
      {
        ref: "D3.1.8–9",
        ahl: false,
        heading: L("Flowering plant life cycle and insect-pollinated flowers", "被子植物の生活環と虫媒花のつくり", "開花植物生命週期與蟲媒花結構"),
        body: L(
          "<p>Like animals, <strong>flowering plants (angiosperms)</strong> alternate between diploid plant bodies and haploid gametes produced inside flowers (<strong>D3.1.8</strong>). Male gametes form inside <strong>pollen grains</strong> in the <strong>anthers</strong>, while each female egg cell forms inside an <strong>ovule</strong> within the <strong>ovary</strong>.</p>" +
          "<p>Two distinct steps must never be confused:</p>" +
          "<ul>" +
          "<li><strong>Pollination:</strong> the physical transfer of pollen from an anther to a receptive stigma (by wind, water, insects, birds or bats).</li>" +
          "<li><strong>Fertilisation:</strong> occurs later, when a compatible pollen grain germinates on the stigma and grows a <strong>pollen tube</strong> down the style into an ovule, delivering a male gamete nucleus to fuse with the female egg cell nucleus, forming a diploid zygote (which develops into an embryo inside a seed).</li>" +
          "</ul>" +
          "<p><strong>Features of an insect-pollinated flower (D3.1.9):</strong></p>" +
          "<ul>" +
          "<li><strong>Sepals:</strong> protective green leaf-like outer whorl enclosing the flower bud.</li>" +
          "<li><strong>Petals:</strong> large, brightly coloured (often patterned with nectar guides and scented) to attract insect pollinators.</li>" +
          "<li><strong>Stamen (male organ):</strong> consists of a stalk-like <strong>filament</strong> supporting a lobed <strong>anther</strong> that produces rough, sticky <strong>pollen</strong> grains inside the flower where brushing insects pick them up.</li>" +
          "<li><strong>Carpel (female organ):</strong> consists of a sticky <strong>stigma</strong> positioned inside the flower to catch pollen from visiting insects, a supporting <strong>style</strong>, and a swollen <strong>ovary</strong> containing <strong>ovules</strong>. Nectaries at the base secrete sugary nectar as a pollinator reward.</li>" +
          "<li><strong>Homologous structures:</strong> sepals, petals, stamens and carpels across diverse flowering plants are <strong>homologous structures</strong> derived from modified leaves in a common angiosperm ancestor—adaptively diverged for insect versus wind pollination (A4.1).</li>" +
          "</ul>" +
          flowerSvg("en"),
          "<p><strong>被子植物</strong>も動物と同様に、複相の植物体と花の中で作られる単相の配偶子の間を行き来します（<strong>D3.1.8</strong>）。雄性配偶子は<strong>葯 (anther)</strong> 内の<strong>花粉粒</strong>に作られ、雌性配偶子（卵細胞）は<strong>子房 (ovary)</strong> 内の<strong>胚珠 (ovule)</strong> の中に形成されます。</p>" +
          "<p>次の2つの段階は明確に区別します。</p>" +
          "<ul>" +
          "<li><strong>受粉 (pollination)：</strong>花粉が葯から柱頭へ運ばれる物理的な移動（風、水、昆虫、鳥などによる）。</li>" +
          "<li><strong>受精 (fertilisation)：</strong>受粉のあと、柱頭で発芽した花粉が花柱を通って胚珠まで<strong>花粉管 (pollen tube)</strong> を伸ばし、精核が卵細胞の核と合体して複相の接合子（種子の胚となる）を作る過程。</li>" +
          "</ul>" +
          "<p><strong>虫媒花の構造と適応 (D3.1.9)：</strong></p>" +
          "<ul>" +
          "<li><strong>がく片 (sepals)：</strong>つぼみの外側を包んで保護する緑色の構造。</li>" +
          "<li><strong>花弁 (petals)：</strong>大きく鮮やかな色（しばしば蜜標や香りをもつ）で昆虫を引き寄せる。</li>" +
          "<li><strong>雄しべ (stamen)：</strong>細い柄である<strong>花糸 (filament)</strong> と、粘着性や突起をもつ<strong>花粉 (pollen)</strong> を作る<strong>葯 (anther)</strong> からなり、花の内側で昆虫の体に花粉が付く位置にある。</li>" +
          "<li><strong>雌しべ／心皮 (carpel)：</strong>昆虫の体から花粉を受け取る粘着性の<strong>柱頭 (stigma)</strong>、それを支える<strong>花柱 (style)</strong>、内部に<strong>胚珠 (ovules)</strong> を納める<strong>子房 (ovary)</strong> からなる。基部の蜜腺が蜜を分泌する。</li>" +
          "<li><strong>相同構造 (homologous structures)：</strong>あらゆる花のがく片・花弁・雄しべ・心皮は共通祖先の葉が特殊化した相同構造であり、虫媒と風媒など多様な送粉様式へ適応放散しています。</li>" +
          "</ul>" +
          flowerSvg("ja"),
          "<p>與動物相似，<strong>開花植物（被子植物）</strong>在二倍體植物體與花內形成的單倍體配子之間交替（<strong>D3.1.8</strong>）。雄配子在<strong>花藥 (anther)</strong> 內的<strong>花粉粒</strong>中形成，而雌性卵細胞在<strong>子房 (ovary)</strong> 內的<strong>胚珠 (ovule)</strong> 中形成。</p>" +
          "<p>必須嚴格區分兩個不同步驟：</p>" +
          "<ul>" +
          "<li><strong>傳粉／授粉 (pollination)：</strong>花粉從花藥轉移至柱頭的物理過程（由昆蟲、風、水或鳥類等媒介完成）。</li>" +
          "<li><strong>受精 (fertilisation)：</strong>傳粉之後，合適的花粉在柱頭萌發並沿花柱向下長出<strong>花粉管 (pollen tube)</strong> 進入胚珠，運送雄核與卵細胞核融合形成二倍體受精卵（發育成種子內的胚）。</li>" +
          "</ul>" +
          "<p><strong>蟲媒花的特徵 (D3.1.9)：</strong></p>" +
          "<ul>" +
          "<li><strong>萼片 (sepals)：</strong>保護花蕾的綠色葉狀外輪結構。</li>" +
          "<li><strong>花瓣 (petals)：</strong>大片且鮮豔（常具蜜導線與芳香），吸引昆蟲傳粉者。</li>" +
          "<li><strong>雄蕊 (stamen)：</strong>由細長的<strong>花絲 (filament)</strong> 及頂端產生具黏性／刺狀<strong>花粉 (pollen)</strong> 的<strong>花藥 (anther)</strong> 組成，位於花冠內讓採蜜昆蟲沾上花粉。</li>" +
          "<li><strong>心皮／雌蕊 (carpel)：</strong>由黏性<strong>柱頭 (stigma)</strong>、<strong>花柱 (style)</strong> 及內含<strong>胚珠 (ovules)</strong> 的<strong>子房 (ovary)</strong> 組成，基部常有蜜腺分泌花蜜吸引昆蟲。</li>" +
          "<li><strong>同源結構 (homologous structures)：</strong>各類開花植物的萼片、花瓣、雄蕊與心皮皆源自共同祖先變態葉的同源器官，演化適應於蟲媒或風媒傳粉。</li>" +
          "</ul>" +
          flowerSvg("zh")
        )
      },
      {
        ref: "D3.1.10–12",
        ahl: false,
        heading: L("Cross-pollination, self-incompatibility, seed dispersal and germination", "他家受粉・自家不和合性と種子散布・発芽", "異花傳粉、自交不親和性、種子傳播與萌發"),
        body: L(
          "<p>Because <strong>cross-pollination</strong> combines alleles from two genetically distinct individuals, plants use both physical and genetic strategies to avoid self-pollination:</p>" +
          "<ul>" +
          "<li><strong>Promoting cross-pollination (D3.1.10):</strong> (1) <strong>Temporal separation</strong>—anthers shed pollen before or after the flower's own stigma becomes receptive; (2) <strong>Structural separation</strong>—positioning the stigma above anthers or producing separate male and female flowers (monoecious or dioecious species); (3) <strong>Animal or wind vectors</strong> carrying pollen between distant plants.</li>" +
          "<li><strong>Self-incompatibility (D3.1.11):</strong> a biochemical recognition mechanism controlled by multiple alleles of an <strong><em>S</em>-gene</strong> (D3.2.8). If a pollen grain carries an <em>S</em>-allele that matches either of the two <em>S</em>-alleles expressed in the diploid stigma/style, biochemical inhibition blocks pollen hydration, germination or pollen-tube growth, preventing self-fertilisation and increasing genetic diversity.</li>" +
          "</ul>" +
          "<p><strong>Seed structure, dispersal and germination (D3.1.12):</strong></p>" +
          "<ul>" +
          "<li><strong>Seed structure:</strong> a protective outer seed coat (<span class=\"term\">testa</span>) encloses the embryo (<span class=\"term\">radicle</span>, the embryonic root, and <span class=\"term\">plumule</span>, the embryonic shoot) plus stored nutrients in <span class=\"term\">cotyledons</span> (thick and reserve-rich in non-endospermic dicot seeds such as beans) or surrounding <strong>endosperm</strong> enclosed by an <strong>aleurone layer</strong> (in cereal grains such as barley).</li>" +
          "<li><strong>Seed dispersal</strong> moves mature seeds away from the parent plant (by wind wings/parachutes, floating water structures, fleshy fruits eaten by animals, hooked burrs on fur, or explosive pods). Dispersal reduces competition with parent plants for light, water and minerals and colonises new habitats. <em>Dispersal is NOT pollination</em>—pollination transfers haploid pollen before fertilisation, whereas dispersal spreads diploid seeds after fertilisation.</li>" +
          "<li><strong>Conditions required for germination:</strong> <strong>water</strong> (rehydrates dormant tissues, splits the seed coat/testa, activates enzymes), <strong>oxygen</strong> (required for aerobic respiration supplying ATP to the growing embryo), and <strong>warmth</strong> (suitable temperature for optimal enzyme activity).</li>" +
          "<li><strong>Role of gibberellin:</strong> after absorbing water, the seed embryo synthesises and releases the hormone <strong>gibberellin (GA)</strong>. Gibberellin diffuses to the <strong>aleurone layer</strong> (around the starch-rich endosperm) and stimulates transcription and synthesis of <strong>amylase</strong>. Amylase hydrolyses insoluble starch reserves into soluble <strong>maltose</strong> (broken down to glucose), fuelling aerobic respiration and cell division until the young shoot photosynthesises.</li>" +
          "</ul>" +
          "<p>Explore flower anatomy, self-incompatibility alleles, and gibberellin-driven germination in Tab 2 of the interactive below.</p>",
          "<p><strong>他家受粉 (cross-pollination)</strong> は異なる個体の対立遺伝子を組み合わせるため、植物は自家受粉を防ぐ仕組みを進化させてきました。</p>" +
          "<ul>" +
          "<li><strong>他家受粉を促す方法 (D3.1.10)：</strong>(1) <strong>時期のずれ</strong>（雄しべの成熟と雌しべの柱頭が花粉を受け取る時期をずらす）、(2) <strong>構造の分離</strong>（柱頭を葯より高く配置する、あるいは雄花と雌花を分ける）、(3) <strong>動物や風</strong>によって遠くの株へ花粉を運ぶ。</li>" +
          "<li><strong>自家不和合性 (self-incompatibility, D3.1.11)：</strong>複対立遺伝子をもつ <strong><em>S</em>遺伝子 (<em>S</em>-gene)</strong> による生化学的認識機構です。花粉が持つ <em>S</em>対立遺伝子が柱頭・花柱の2つの <em>S</em>対立遺伝子のいずれかと一致すると、生化学的反応によって花粉の発芽や花粉管の伸長が阻止され、自家受精が防がれて種の遺伝的多様性が高まります。</li>" +
          "</ul>" +
          "<p><strong>種子の構造・散布と発芽 (D3.1.12)：</strong></p>" +
          "<ul>" +
          "<li><strong>種子の構造：</strong>丈夫な<strong>種皮 (testa)</strong> の内側に胚（根になる<strong>幼根 radicle</strong> と芽になる<strong>幼芽 plumule</strong>）および養分貯蔵組織があり、インゲンマメなどの双子葉種子では厚い<strong>子葉 (cotyledons)</strong> に、オオムギなどの穀粒では糊粉層に包まれた<strong>胚乳 (endosperm)</strong> に養分が蓄えられます。</li>" +
          "<li><strong>種子散布 (seed dispersal)：</strong>受精後にできた種子を親株から離れた場所へ運ぶ仕組み（風・水・動物の摂食や付着・果実の弾けなど）。親株との光や水・無機養分をめぐる競争を避け、新天地へ分布を広げます。<em>受粉（花粉の移動）とはまったく別の過程</em>です。</li>" +
          "<li><strong>発芽の3条件：</strong><strong>水</strong>（組織の再水和と酵素の活性化、種皮の開裂）、<strong>酸素</strong>（胚の成長に必要なATPを作る有気呼吸のため）、<strong>適切な温度（暖かさ）</strong>（酵素が効率よく働くため）。</li>" +
          "<li><strong>ジベレリン (gibberellin) の働き：</strong>吸水した胚が植物ホルモンである<strong>ジベレリン</strong>を分泌すると、糊粉層 (aleurone layer) に伝わって<strong>アミラーゼ (amylase)</strong> の合成を誘導します。アミラーゼが胚乳のデンプンをマルトースやグルコースへ加水分解し、幼植物が光合成を始めるまでの呼吸と成長を支えます。</li>" +
          "</ul>" +
          "<p>下のインタラクティブ（タブ2）で花の構造、自家不和合性、ジベレリンによる発芽を試してみましょう。</p>",
          "<p><strong>異花傳粉 (cross-pollination)</strong> 結合兩個遺傳相異個體的等位基因，因此植物演化出物理及生化機制防止自交：</p>" +
          "<ul>" +
          "<li><strong>促進異花傳粉的方法 (D3.1.10)：</strong>(1) <strong>時間分隔</strong>（雄蕊成熟散粉與柱頭接受花粉錯開時間）；(2) <strong>空間／結構分隔</strong>（柱頭與花藥高度錯開，或分為單性雄花與雌花）；(3) <strong>動物或風力媒介</strong>把花粉傳送到遠處植株。</li>" +
          "<li><strong>自交不親和性 (self-incompatibility, D3.1.11)：</strong>由具複等位基因的 <strong><em>S</em> 基因</strong>控制的生化識別機制。若花粉攜帶與柱頭／花柱二倍體組織相同的 <em>S</em> 等位基因，花粉吸水、萌發或花粉管生長便會被化學阻斷，避免自花受精並維持物種遺傳變異。</li>" +
          "</ul>" +
          "<p><strong>種子結構、傳播與萌發 (D3.1.12)：</strong></p>" +
          "<ul>" +
          "<li><strong>種子結構：</strong>外層保護性的<span class=\"term\">種皮 (testa)</span> 包圍胚（將發育成根部的<span class=\"term\">胚根 radicle</span> 與將發育成莖葉的<span class=\"term\">胚芽 plumule</span>）與儲藏養分——在豆類等雙子葉種子中儲於肥厚的<span class=\"term\">子葉 (cotyledons)</span>，在大麥等穀粒中則儲於被<strong>糊粉層</strong>包圍的<strong>胚乳 (endosperm)</strong>。</li>" +
          "<li><strong>種子傳播 (seed dispersal)：</strong>藉風力、水流、動物取食或鉤附毛皮、果實爆裂等把種子帶離親代，減少親代與子代在光線、水分與礦物質上的競爭，並開拓新棲息地。<em>種子傳播絕不等同於傳粉</em>（傳粉在受精前運送單倍體花粉；種子傳播在受精後散播二倍體種子）。</li>" +
          "<li><strong>萌發必要條件：</strong><strong>水</strong>（重新水合細胞、撐破種皮、活化酶）、<strong>氧氣</strong>（供胚進行有氧呼吸產生 ATP）、<strong>適宜溫度／溫暖</strong>（確保酶促反應速率）。</li>" +
          "<li><strong>赤黴素 (gibberellin) 的作用：</strong>種子吸水後，胚合成並釋放植物激素<strong>赤黴素</strong>，擴散至糊粉層誘導合成<strong>澱粉酶 (amylase)</strong>；澱粉酶把儲藏的不溶性澱粉水解為可溶性麥芽糖與葡萄糖，為胚的有氧呼吸與生長提供能量，直至幼苗展開光合作用。</li>" +
          "</ul>" +
          "<p>在下方互動工具的分頁 2 探索花朵構造、自交不親和性與赤黴素萌發機制。</p>"
        ),
        widget: "reproduction-cycles",
        widgetOptions: { tab: 1 },
        examTip: L(
          "Never write 'seed pollination'. Pollen moves from anther to stigma (pollination); seeds move away from the parent plant after fertilisation (seed dispersal). For germination, name water, oxygen, warmth, and gibberellin inducing amylase.",
          "「種子の受粉」とは絶対に書かないでください。受精前の花粉の移動が「受粉」、受精後の種子の移動が「種子散布」です。発芽では水・酸素・温度と、ジベレリンによるアミラーゼ誘導を明記しましょう。",
          "切勿混淆「傳粉」與「種子傳播」：受精前移動花粉是傳粉；受精後散播種子是種子傳播。答萌發題須寫出：水、氧氣、溫暖，以及赤黴素誘導澱粉酶水解澱粉。"
        )
      },
      {
        ref: "D3.1.13",
        ahl: true,
        heading: L("Control of puberty by GnRH and sex hormones", "GnRHと性ホルモンによる思春期の制御", "GnRH 與性激素對青春期的調控"),
        body: L(
          "<p>In humans, <strong>puberty</strong> transforms a child's reproductive system into a sexually mature adult system capable of producing gametes and reproducing. It is initiated by the brain:</p>" +
          "<ol>" +
          "<li>At the onset of puberty, the <strong>hypothalamus</strong> increases pulsatile secretion of <strong>gonadotropin-releasing hormone (GnRH)</strong> into the portal blood vessels leading to the anterior pituitary.</li>" +
          "<li>GnRH stimulates the <strong>anterior pituitary</strong> to secrete two gonadotropins: <strong>LH</strong> and <strong>FSH</strong>.</li>" +
          "<li>In <strong>males</strong>, LH and FSH stimulate the <strong>testes</strong> to initiate spermatogenesis and secrete <strong>testosterone</strong>, driving primary maturation (testis/penis enlargement) and secondary sexual characteristics (deepening voice, facial/axillary/pubic hair, increased muscle and bone mass).</li>" +
          "<li>In <strong>females</strong>, FSH and LH stimulate ovarian follicles to mature and secrete <strong>oestradiol and progesterone</strong>, initiating menstrual cycles and driving secondary sexual characteristics (breast development, widening of hips/pelvic girdle, pubic/axillary hair).</li>" +
          "</ol>",
          "<p>ヒトの<strong>思春期 (puberty)</strong> における第二次性徴と生殖機能の成熟は、脳からのホルモン指令で始まります。</p>" +
          "<ol>" +
          "<li>思春期に入ると、<strong>視床下部</strong>が<strong>性腺刺激ホルモン放出ホルモン (gonadotropin-releasing hormone, GnRH)</strong> の拍動性分泌を増やします。</li>" +
          "<li>GnRHは<strong>脳下垂体前葉</strong>を刺激し、<strong>LH</strong> と <strong>FSH</strong> の分泌を促します。</li>" +
          "<li><strong>男性：</strong>LHとFSHが<strong>精巣</strong>に働いて精子形成を開始させ、<strong>テストステロン (testosterone)</strong> の分泌により生殖器の発育や第二次性徴（変声、体毛・ひげ、骨格・筋肉量の増加）を促します。</li>" +
          "<li><strong>女性：</strong>FSHとLHが卵巣の卵胞を刺激して<strong>エストラジオールとプロゲステロン</strong>の分泌を高め、月経周期の開始と第二次性徴（乳房の発達、骨盤の広がり、体毛）を引き起こします。</li>" +
          "</ol>",
          "<p>人類的<strong>青春期 (puberty)</strong> 使生殖系統發育成熟並具備產生配子的能力，由腦部激素級聯啟動：</p>" +
          "<ol>" +
          "<li>青春期開始時，<strong>下丘腦</strong>以脈衝形式增加分泌<strong>促性腺激素釋放激素 (GnRH)</strong>。</li>" +
          "<li>GnRH 刺激<strong>垂體前葉</strong>分泌兩種促性腺激素：<strong>LH</strong> 與 <strong>FSH</strong>。</li>" +
          "<li><strong>男性：</strong>LH 與 FSH 刺激<strong>睪丸</strong>啟動精子發生並分泌<strong>睪酮 (testosterone)</strong>，促進性器官發育及第二性徵（聲音變低沉、體毛與鬍鬚生長、肌肉與骨骼增加）。</li>" +
          "<li><strong>女性：</strong>FSH 與 LH 刺激卵巢卵泡成熟並分泌<strong>雌二醇與孕酮</strong>，啟動月經週期並促進第二性徵（乳房發育、骨盆變寬、腋毛與陰毛生長）。</li>" +
          "</ol>"
        )
      },
      {
        ref: "D3.1.14",
        ahl: true,
        heading: L("Spermatogenesis and oogenesis in humans", "ヒトにおける精子形成と卵形成", "人類的精子發生與卵子發生"),
        body: L(
          "<p>Both <strong>spermatogenesis</strong> (in seminiferous tubules of the testes) and <strong>oogenesis</strong> (in ovarian follicles) follow the same four fundamental stages—<strong>mitosis</strong> of diploid germ cells, <strong>cell growth</strong>, two divisions of <strong>meiosis (I and II)</strong>, and <strong>differentiation</strong>—yet differ sharply in timing, cytokinesis and output:</p>" +
          "<ul>" +
          "<li><strong>Spermatogenesis:</strong> starts at puberty and continues throughout life. Diploid spermatogonia divide by mitosis, grow into primary spermatocytes (2<em>n</em>), and complete meiosis I and II with <strong>equal cytokinesis</strong>, producing <strong>four equal haploid spermatids</strong> per primary spermatocyte that differentiate into millions of tiny, motile sperm daily.</li>" +
          "<li><strong>Oogenesis:</strong> begins in the female foetus before birth; oogonia multiply by mitosis and arrest in <strong>prophase I</strong> as primary oocytes (2<em>n</em>). From puberty to menopause, one primary oocyte typically resumes meiosis I each cycle with <strong>unequal cytokinesis</strong>, forming one large haploid <strong>secondary oocyte</strong> (retaining nearly all cytoplasm and yolk/organelles) plus a tiny first <strong>polar body</strong>. Meiosis II pauses at <strong>metaphase II</strong> and completes only if fertilised, budding off a second polar body.</li>" +
          "</ul>",
          "<p><strong>精子形成 (spermatogenesis)</strong>（精巣の精細管）と<strong>卵形成 (oogenesis)</strong>（卵巣の卵胞）は、どちらも<strong>体細胞分裂・成長・減数分裂（IとII）・分化</strong>の4段階を経ますが、時期・細胞質分裂の均等性・産生数に大きな違いがあります。</p>" +
          "<ul>" +
          "<li><strong>精子形成：</strong>思春期に始まり生涯続きます。複相の精原細胞が体細胞分裂後に成長して一次精母細胞（2<em>n</em>）となり、<strong>均等な細胞質分裂</strong>を伴う減数分裂を経て<strong>1個から4個の等しい単相精子細胞</strong>ができ、毎日数千万個の小型で運動性の精子へ分化します。</li>" +
          "<li><strong>卵形成：</strong>胎児期に始まり、一次卵母細胞（2<em>n</em>）は第一減数分裂前期で停止して出生します。思春期〜閉経期まで通常1周期に1個が再開し、<strong>不均等な細胞質分裂 (unequal cytokinesis)</strong> によってほとんどの細胞質を受け取る大きな<strong>二次卵母細胞</strong>と、ごく小さな<strong>第一極体 (polar body)</strong> に分かれます。第二減数分裂は中期で停止し、受精したときにのみ完了して第二極体を放出します。</li>" +
          "</ul>",
          "<p>人類的<strong>精子發生 (spermatogenesis)</strong>（於睪丸曲細精管）與<strong>卵子發生 (oogenesis)</strong>（於卵巢卵泡）均經歷<strong>有絲分裂</strong>、<strong>細胞生長</strong>、<strong>減數分裂 I 與 II</strong> 及<strong>分化</strong>四個共同階段，但在時間跨度、胞質分裂均等性與產量上截然不同：</p>" +
          "<ul>" +
          "<li><strong>精子發生：</strong>青春期開始並持續終生。精原細胞經有絲分裂和生長成為初級精母細胞 (2<em>n</em>)，經<strong>均等胞質分裂</strong>完成減數分裂 I 與 II，每個初級精母細胞產生 <strong>4 個等大的單倍體精細胞</strong>，最終分化為每日數以百萬計的小型游動精子。</li>" +
          "<li><strong>卵子發生：</strong>在女性胎兒期即啟動，初級卵母細胞 (2<em>n</em>) 停滯於減數分裂前期 I。從青春期至更年期，通常每週期只有一枚恢復減數分裂 I，藉<strong>不均等胞質分裂 (unequal cytokinesis)</strong> 產生一枚保留絕大部分細胞質與養分的大型<strong>次級卵母細胞</strong>及一個微小的<strong>第一極體 (polar body)</strong>。減數分裂 II 停滯於中期 II，僅在受精時才完成並釋出第二極體。</li>" +
          "</ul>"
        ),
        deeperTitle: L("Go deeper: spermatogenesis vs oogenesis comparison table", "もっと深く: 精子形成と卵形成の比較表", "深入探討：精子發生與卵子發生比較表"),
        deeper: L(
          "<table>" +
          "<tr><th>Feature</th><th>Spermatogenesis</th><th>Oogenesis</th></tr>" +
          "<tr><td><strong>Site</strong></td><td>Germinal epithelium of seminiferous tubules (testes)</td><td>Germinal epithelium &amp; follicles (ovaries)</td></tr>" +
          "<tr><td><strong>Timing &amp; lifespan</strong></td><td>Begins at puberty; continuous throughout adult life</td><td>Begins in foetus; paused at prophase I until puberty, metaphase II until fertilisation; ends at menopause</td></tr>" +
          "<tr><td><strong>Cytokinesis</strong></td><td><strong>Equal</strong> in meiosis I and II</td><td><strong>Unequal</strong> in meiosis I and II (preserves cytoplasm/nutrients for embryo)</td></tr>" +
          "<tr><td><strong>Functional gametes per diploid primary cell</strong></td><td><strong>4</strong> functional haploid sperm</td><td><strong>1</strong> large functional ovum + 2–3 tiny polar bodies that degenerate</td></tr>" +
          "<tr><td><strong>Daily / cyclic output</strong></td><td>Millions per day continuously</td><td>Usually 1 secondary oocyte released per ~28-day cycle</td></tr>" +
          "<tr><td><strong>Hormonal control</strong></td><td>FSH + testosterone (driven by GnRH/LH)</td><td>FSH + LH + oestradiol + progesterone</td></tr>" +
          "</table>",
          "<table>" +
          "<tr><th>比較項目</th><th>精子形成 (Spermatogenesis)</th><th>卵形成 (Oogenesis)</th></tr>" +
          "<tr><td><strong>場所</strong></td><td>精巣の精細管（胚上皮）</td><td>卵巣の胚上皮・卵胞</td></tr>" +
          "<tr><td><strong>開始時期と期間</strong></td><td>思春期から始まり生涯連続的に進行</td><td>胎児期に開始；第一前期と第二中期で停止し閉経まで継続</td></tr>" +
          "<tr><td><strong>細胞質分裂</strong></td><td>減数分裂 I・II ともに<strong>均等</strong></td><td>減数分裂 I・II ともに<strong>不均等</strong>（胚のための栄養を集中）</td></tr>" +
          "<tr><td><strong>一次細胞1個からの配偶子数</strong></td><td>機能的な精子 <strong>4個</strong></td><td>機能的な卵子 <strong>1個</strong> ＋ 退化する極体 2〜3個</td></tr>" +
          "<tr><td><strong>産生ペース</strong></td><td>毎日数千万個以上</td><td>通常28日周期につき1個の二次卵母細胞を排卵</td></tr>" +
          "<tr><td><strong>ホルモン制御</strong></td><td>FSH ＋ テストステロン（GnRH/LHが駆動）</td><td>FSH ＋ LH ＋ エストラジオール ＋ プロゲステロン</td></tr>" +
          "</table>",
          "<table>" +
          "<tr><th>比較項目</th><th>精子發生 (Spermatogenesis)</th><th>卵子發生 (Oogenesis)</th></tr>" +
          "<tr><td><strong>位置</strong></td><td>睪丸曲細精管生發上皮</td><td>卵巢生發上皮與卵泡</td></tr>" +
          "<tr><td><strong>時間與持續期</strong></td><td>青春期開始，終生持續不斷</td><td>胎兒期開始；停滯於前期 I 至青春期、中期 II 至受精，至更年期結束</td></tr>" +
          "<tr><td><strong>胞質分裂</strong></td><td>減數分裂 I 與 II 皆為<strong>均等分裂</strong></td><td>減數分裂 I 與 II 皆為<strong>不均等分裂</strong>（為胚胎保留細胞質與養分）</td></tr>" +
          "<tr><td><strong>每個初級細胞產生的配子</strong></td><td><strong>4 個</strong>具功能的單倍體精子</td><td><strong>1 枚</strong>大型卵細胞 ＋ 2–3 個退化極體</td></tr>" +
          "<tr><td><strong>產量與節律</strong></td><td>每日持續產生數以百萬計</td><td>通常每約 28 天週期排出 1 枚次級卵母細胞</td></tr>" +
          "<tr><td><strong>激素調控</strong></td><td>FSH ＋ 睪酮（受 GnRH/LH 調控）</td><td>FSH ＋ LH ＋ 雌二醇 ＋ 孕酮</td></tr>" +
          "</table>"
        )
      },
      {
        ref: "D3.1.15–17",
        ahl: true,
        heading: L("Preventing polyspermy, blastocyst implantation and hCG pregnancy tests", "多精拒否、胚盤胞の着床およびhCG妊娠検査", "防止多精受精、囊胚著床與 hCG 驗孕"),
        body: L(
          "<p><strong>Preventing polyspermy (D3.1.15):</strong> Fertilisation by more than one sperm (polyspermy) would create a triploid or polyploid zygote unable to develop normally. Two sequential reactions ensure only one sperm nucleus enters:</p>" +
          "<ol>" +
          "<li><strong>Acrosome reaction:</strong> when sperm reach the egg's outer glycoprotein coat—the <strong>zona pellucida</strong>—receptors trigger exocytosis of hydrolytic enzymes (proteases) from the sperm head's <strong>acrosome</strong>, digesting a narrow channel through the zona pellucida so one sperm reaches the egg plasma membrane.</li>" +
          "<li><strong>Cortical reaction:</strong> the moment the first sperm's plasma membrane fuses with the egg plasma membrane, vesicles near the egg surface (<strong>cortical granules</strong>) undergo exocytosis, releasing enzymes into the zona pellucida. These enzymes cross-link glycoproteins and destroy sperm-binding receptors, <strong>hardening the zona pellucida</strong> as an impenetrable fertilisation envelope that blocks all other sperm.</li>" +
          "</ol>" +
          "<p><strong>Blastocyst development and implantation (D3.1.16):</strong> As the diploid zygote travels down the oviduct, repeated mitotic cleavage divisions (without cell growth) produce a hollow ball of cells by ~day 5 called a <strong>blastocyst</strong>:</p>" +
          "<ul>" +
          "<li><strong>Inner cell mass:</strong> cluster of cells inside one pole that will develop into the embryo itself.</li>" +
          "<li><strong>Trophoblast:</strong> single outer layer of cells surrounding a <strong>fluid-filled cavity</strong>; it adheres to and digests into the thickened, vascularised <strong>endometrium</strong> around <strong>day 7 (implantation)</strong> and forms the foetal contribution to the placenta.</li>" +
          "</ul>" +
          blastocystSvg("en") +
          "<p><strong>hCG secretion and pregnancy testing (D3.1.17):</strong> The implanting embryo/<strong>trophoblast</strong> secretes <strong>human chorionic gonadotropin (hCG)</strong> into maternal blood (and urine). hCG maintains the <strong>corpus luteum</strong>, preventing it from degenerating so it keeps secreting progesterone and oestradiol to sustain the endometrium during early pregnancy.</p>" +
          "<p><strong>How a lateral-flow pregnancy test works:</strong></p>" +
          "<ol>" +
          "<li>Urine wicks across a reaction zone containing <strong>free monoclonal antibodies</strong> specific to hCG, each tagged with a coloured dye particle. If hCG is present, hCG–antibody–dye complexes form.</li>" +
          "<li>The fluid moves to the <strong>test line</strong>, which contains <strong>immobilised anti-hCG monoclonal antibodies</strong> binding a different site on hCG, trapping the dyed complexes to form a visible coloured line.</li>" +
          "<li>Excess free dye-labelled antibodies continue to the <strong>control line</strong>, where immobilised anti-antibodies capture them, proving the test strip worked correctly.</li>" +
          "</ol>" +
          "<p>Use Tab 3 of the interactive below to step through the acrosome and cortical reactions, blastocyst implantation, hCG testing, and childbirth feedback.</p>",
          "<p><strong>多精拒否 (preventing polyspermy, D3.1.15)：</strong>複数の精子が卵に入ると異常な倍数体となるため、次の2段階の反応で1個だけの受精を保証します。</p>" +
          "<ol>" +
          "<li><strong>先体反応 (acrosome reaction)：</strong>精子が卵を包む糖タンパク質の層である<strong>透明帯 (zona pellucida)</strong> に達すると、精子頭部の<strong>先体</strong>から加水分解酵素が放出されて透明帯を局所的に溶かし、精子が卵細胞膜へ到達できるようにします。</li>" +
          "<li><strong>表層反応 (cortical reaction)：</strong>最初の精子が卵の細胞膜と融合した瞬間、卵細胞質直下の<strong>表層顆粒 (cortical granules)</strong> がエキソサイトーシスで酵素を透明帯へ放出し、糖タンパク質を架橋して精子受容体を壊すことで<strong>透明帯を硬化</strong>させ、後続の精子の侵入を完全に遮断します。</li>" +
          "</ol>" +
          "<p><strong>胚盤胞の形成と着床 (D3.1.16)：</strong>輸卵管を下る間に接合子は体細胞分裂（卵割）を繰り返し、受精5日目頃に中空の細胞球である<strong>胚盤胞 (blastocyst)</strong> になります。</p>" +
          "<ul>" +
          "<li><strong>内細胞塊 (inner cell mass)：</strong>胚そのものへと発生する細胞群。</li>" +
          "<li><strong>栄養芽層 (trophoblast)：</strong><strong>液体の腔</strong>を囲む外側の細胞層で、<strong>受精7日目頃に厚い子宮内膜へ着床 (implantation)</strong> し、胎盤の胎児側を形成します。</li>" +
          "</ul>" +
          blastocystSvg("ja") +
          "<p><strong>hCGの分泌と妊娠検査 (D3.1.17)：</strong>着床した胚（<strong>栄養芽層</strong>）は<strong>ヒト絨毛性ゴナドトロピン (hCG)</strong> を分泌し、黄体を維持することでプロゲステロン分泌を続けさせ子宮内膜を保ちます。</p>" +
          "<p>尿中hCGを検出する検査薬には2種類の<strong>モノクローナル抗体 (monoclonal antibodies)</strong> が使われます：(1) 反応帯で色素付きの<strong>遊離抗hCG抗体</strong>が尿中hCGと結合し、(2) 判定ラインの<strong>固定化抗hCG抗体</strong>が複合体を捕捉して発色線を作り、(3) 余剰抗体が対照ラインに捕まって検査の正常動作を示します。</p>" +
          "<p>下のインタラクティブ（タブ3）で多精拒否、胚盤胞着床、hCG検査、出産のフィードバックを順に操作してみましょう。</p>",
          "<p><strong>防止多精受精 (preventing polyspermy, D3.1.15)：</strong>若超過一個精子進入卵子會形成異常多倍體，因此有兩步相連機制確保單精受精：</p>" +
          "<ol>" +
          "<li><strong>頂體反應 (acrosome reaction)：</strong>精子抵達卵子外圍的糖蛋白層——<strong>透明帶 (zona pellucida)</strong> 時，精子頭部的<strong>頂體</strong>胞吐釋放水解酶，在透明帶消化出通道讓精子接觸卵細胞膜。</li>" +
          "<li><strong>皮層反應 (cortical reaction)：</strong>第一個精子質膜與卵細胞膜融合的一刻，卵細胞膜下方的<strong>皮層顆粒 (cortical granules)</strong> 立即胞吐釋放酶至透明帶，交聯糖蛋白並破壞精子受體，使<strong>透明帶變硬</strong>，阻止其他精子再進入。</li>" +
          "</ol>" +
          "<p><strong>囊胚發育與著床 (D3.1.16)：</strong>受精卵沿輸卵管下行時進行多次有絲卵裂（細胞不長大），約第 5 天形成中空球體<strong>囊胚 (blastocyst)</strong>：</p>" +
          "<ul>" +
          "<li><strong>內細胞團 (inner cell mass)：</strong>位於一極的細胞團，日後發育成胚胎本身。</li>" +
          "<li><strong>滋養層 (trophoblast)：</strong>包圍<strong>囊胚腔（液體腔）</strong>的外層細胞；約於<strong>第 7 天植入</strong>增厚血管化的子宮內膜（<strong>著床</strong>），並發育為胎盤的胎兒部分。</li>" +
          "</ul>" +
          blastocystSvg("zh") +
          "<p><strong>hCG 分泌與驗孕試紙 (D3.1.17)：</strong>著床中的<strong>滋養層</strong>分泌<strong>人絨毛膜促性腺激素 (hCG)</strong> 進入母體血液和尿液。hCG 維持<strong>黃體</strong>不退化，使其持續分泌孕酮與雌二醇以保持子宮內膜完整。</p>" +
          "<p>驗孕棒利用<strong>單克隆抗體 (monoclonal antibodies)</strong> 檢測尿液 hCG：(1) 尿液流經含<strong>游離染標抗 hCG 單克隆抗體</strong>的區域並與 hCG 結合；(2) 測試線上的<strong>固定化抗 hCG 單克隆抗體</strong>捕獲該複合物顯現彩色條紋；(3) 多餘游離抗體流至對照線被固定抗體捕獲，顯示試紙運作正常。</p>" +
          "<p>使用下方互動工具的分頁 3，逐步探索頂體與皮層反應、囊胚著床、hCG 檢測及分娩反饋。</p>"
        ),
        widget: "reproduction-cycles",
        widgetOptions: { tab: 2 }
      },
      {
        ref: "D3.1.18–19",
        ahl: true,
        heading: L("The placenta, pregnancy hormones and childbirth", "胎盤の働き、妊娠のホルモンと分娩の制御", "胎盤交換、妊娠激素與分娩控制"),
        body: L(
          "<p><strong>Role of the placenta (D3.1.18):</strong> Once formed by the trophoblast and maternal endometrium, the <strong>placenta</strong> sustains the foetus until birth:</p>" +
          "<ul>" +
          "<li><strong>Structural adaptations:</strong> thousands of branching <strong>chorionic villi</strong> create an enormous surface area bathed in maternal blood within intervillous spaces, separated from foetal capillaries by a very thin <strong>selective placental barrier</strong>. Maternal and foetal blood <em>never mix</em> directly (preventing blood-group agglutination and damage from higher maternal blood pressure).</li>" +
          "<li><strong>Exchange mechanisms across the placental barrier:</strong>" +
          "<ul>" +
          "<li><strong>Mother → Foetus:</strong> O<sub>2</sub> (simple diffusion; foetal haemoglobin has higher O<sub>2</sub> affinity than adult HbA), glucose (facilitated diffusion), amino acids &amp; mineral ions (active transport), lipids/fatty acids (diffusion/endocytosis), water (osmosis), and maternal <strong>IgG antibodies</strong> (endocytosis, conferring passive immunity).</li>" +
          "<li><strong>Foetus → Mother:</strong> CO<sub>2</sub> and <strong>urea</strong> (diffusion down concentration gradients), plus excess water (osmosis).</li>" +
          "</ul></li>" +
          "<li><strong>Endocrine role:</strong> from ~weeks 9–12, the placenta takes over from the corpus luteum, secreting large amounts of <strong>progesterone</strong> and oestradiol.</li>" +
          "</ul>" +
          "<p><strong>Hormonal control of pregnancy and childbirth (D3.1.19):</strong> Throughout pregnancy, high <strong>progesterone</strong> maintains the endometrium and inhibits contractions of the uterine smooth muscle (myometrium). Near full term, progesterone levels drop while oestrogen rises, making the myometrium sensitive to <strong>oxytocin</strong>:</p>" +
          "<ol>" +
          "<li>The foetal head presses on and stretches the <strong>cervix</strong>.</li>" +
          "<li>Cervical stretch receptors send nerve impulses to the hypothalamus, triggering the <strong>posterior pituitary</strong> to secrete <strong>oxytocin</strong> into the blood.</li>" +
          "<li>Oxytocin stimulates stronger smooth-muscle contractions of the uterus (and local prostaglandin release), pushing the foetus harder against the cervix.</li>" +
          "<li>Increased cervical stretch triggers even more oxytocin release—a classic <strong>positive feedback loop</strong> that amplifies contractions until the baby is delivered.</li>" +
          "</ol>",
          "<p><strong>胎盤の働き (D3.1.18)：</strong>栄養芽層と子宮内膜から形成される<strong>胎盤 (placenta)</strong> は、出生まで胎児の生存を支えます。</p>" +
          "<ul>" +
          "<li><strong>構造的適応：</strong>無数の<strong>絨毛膜絨毛 (chorionic villi)</strong> が極めて広い表面積と薄い拡散距離を作り出します。絨毛間の母体血と絨毛内の胎児毛細血管は<strong>選択的な胎盤関門</strong>で隔てられ、血液が直接混ざることはありません（血液型の凝集や高い母体血圧による損傷を防ぐ）。</li>" +
          "<li><strong>物質交換の仕組み：</strong>母体→胎児へは、O<sub>2</sub>（単純拡散：胎児ヘモグロビンは成人よりO<sub>2</sub>親和性が高い）、グルコース（促進拡散）、アミノ酸・無機イオン（能動輸送）、脂質（拡散等）、水（浸透）、母体の<strong>抗体 (IgG)</strong>（エンドサイトーシスによる受動免疫）が運ばれます。胎児→母体へは CO<sub>2</sub> と<strong>尿素 (urea)</strong>（拡散）が排出されます。</li>" +
          "<li><strong>内分泌機能：</strong>妊娠中期以降は黄体に代わって胎盤自身が大量の<strong>プロゲステロン</strong>とエストラジオールを分泌します。</li>" +
          "</ul>" +
          "<p><strong>妊娠と分娩のホルモン制御 (D3.1.19)：</strong>妊娠中は高い<strong>プロゲステロン</strong>が子宮内膜を保ち子宮筋の収縮を抑えます。出産間近になるとプロゲステロンが減りエストロゲンが増えて子宮筋の感受性が高まります。胎児の頭が<strong>子宮頸部</strong>を押し広げると伸展受容器から視床下部へ信号が伝わり、<strong>脳下垂体後葉</strong>から<strong>オキシトシン (oxytocin)</strong> が分泌されます。オキシトシンが子宮収縮を強めると子宮頸部がさらに伸び、さらに多くのオキシトシンが出る<strong>正のフィードバック</strong>が出産完了まで続きます。</p>",
          "<p><strong>胎盤的功能 (D3.1.18)：</strong>由滋養層與母體子宮內膜共同組成的<strong>胎盤 (placenta)</strong> 維繫胎兒發育直至出生：</p>" +
          "<ul>" +
          "<li><strong>結構適應：</strong>大量分支的<strong>絨毛膜絨毛 (chorionic villi)</strong> 浸在母體血竇中，提供極大表面積與極短擴散距離；薄而具選擇性的<strong>胎盤屏障</strong>把母血與胎兒微血管血液嚴格分隔，兩者<em>永不直接混合</em>（避免血型凝集及母體高血壓損傷胎兒血管）。</li>" +
          "<li><strong>物質交換機制：</strong>母體 → 胎兒：O<sub>2</sub>（簡單擴散；胎兒血紅蛋白對 O<sub>2</sub> 親和力高於成人血紅蛋白）、葡萄糖（易化擴散）、氨基酸與無機離子（主動運輸）、脂質（擴散／胞吞）、水（滲透）及母體 <strong>IgG 抗體</strong>（胞吞作用提供被動免疫）。胎兒 → 母體：CO<sub>2</sub> 與<strong>尿素 (urea)</strong>（沿濃度梯度擴散）。</li>" +
          "<li><strong>內分泌作用：</strong>懷孕約第 9–12 週起，胎盤接替黃體分泌大量<strong>孕酮</strong>與雌二醇。</li>" +
          "</ul>" +
          "<p><strong>妊娠與分娩的激素調控 (D3.1.19)：</strong>整個孕期高濃度<strong>孕酮</strong>維持子宮內膜並抑制子宮平滑肌收縮。臨近分娩時孕酮回落而雌激素上升，提高子宮肌層對催產素的敏感度：胎頭壓迫並牽張<strong>子宮頸</strong> → 牽張感受器傳訊至下丘腦 → <strong>垂體後葉</strong>分泌<strong>催產素 (oxytocin)</strong> → 增強子宮收縮把胎兒推向子宮頸 → 更強牽張刺激釋放更多催產素，透過<strong>正反饋</strong>一直放大至胎兒娩出。</p>"
        )
      },
      {
        ref: "D3.1.20",
        ahl: true,
        heading: L("NOS: Hormone replacement therapy (HRT) and coronary heart disease", "NOS：ホルモン補充療法 (HRT) と冠動脈性心疾患", "科學的本質：荷爾蒙補充療法 (HRT) 與冠心病風險"),
        body: L(
          "<p>After menopause, falling oestradiol causes symptoms such as hot flushes and bone density loss. <strong>Hormone replacement therapy (HRT)</strong> supplies oestrogen (often with progestin) to relieve these symptoms. Evaluating whether HRT protects against <strong>coronary heart disease (CHD)</strong> illustrates why experimental design matters:</p>" +
          "<ul>" +
          "<li><strong>Early observational cohort studies (1980s–1990s):</strong> reported ~35–50% lower CHD rates among women taking HRT compared with non-users, leading many doctors to prescribe HRT for heart prevention.</li>" +
          "<li><strong>Confounding bias:</strong> observational cohorts lacked randomisation. Women who chose HRT tended to be wealthier, more physically active, better nourished, less likely to smoke, and better monitored medically—a <strong>healthy-user bias</strong> creating an apparent correlation that was not caused by HRT.</li>" +
          "<li><strong>Women's Health Initiative (WHI) randomised controlled trial (2002):</strong> over 16,000 postmenopausal women were randomly assigned to combined HRT or placebo. Randomisation balanced confounding lifestyle variables, revealing <strong>no CHD protection</strong> and a <strong>small increase in CHD, stroke and venous blood clot events</strong> (stopping the trial early).</li>" +
          "</ul>",
          "<p>閉経後のエストラジオール低下によるほてりや骨密度低下を和らげるため、<strong>ホルモン補充療法 (HRT)</strong> が用いられてきました。HRTが<strong>冠動脈性心疾患 (CHD)</strong> を予防するかどうかの検証は、科学的方法論の重要な教訓です。</p>" +
          "<ul>" +
          "<li><strong>初期の観察研究（コホート研究）：</strong>HRT服用者でCHD発症率が約35〜50%低いと報告され、一時は心臓病予防に広く処方されました。</li>" +
          "<li><strong>交絡バイアス（健康利用者バイアス）：</strong>無作為割り付けがない観察研究では、自らHRTを選ぶ女性は平均して社会経済的地位が高く、喫煙率が低く、運動習慣や受診行動が良好であるという<strong>交絡因子</strong>が結果を歪めていました。</li>" +
          "<li><strong>WHI 無作為化比較試験 (RCT)：</strong>1万6千人以上の閉経後女性をHRT群とプラセボ群に無作為に分けた結果、<strong>CHD予防効果は認められず、むしろCHD・脳卒中・血栓症リスクがわずかに上昇</strong>することが判明し、臨床指針が大きく改められました。</li>" +
          "</ul>",
          "<p>更年期後雌二醇下降常引致潮熱與骨質流失，<strong>荷爾蒙補充療法 (HRT)</strong> 曾被廣泛處方。科學界評估 HRT 能否預防<strong>冠心病 (CHD)</strong> 的歷程，深刻展現隨機對照試驗與觀察研究的分別：</p>" +
          "<ul>" +
          "<li><strong>早期觀察性隊列研究：</strong>發現服用 HRT 的女性患冠心病比率比未服用者低約 35–50%，使醫學界一度把 HRT 用作心臟保護治療。</li>" +
          "<li><strong>混淆偏差（健康使用者偏差）：</strong>觀察研究缺乏隨機分組。自行選擇服用 HRT 的女性平均社經地位較高、吸煙率較低、更注重飲食運動及定期體檢，這些<strong>混淆變量 (confounders)</strong> 製造出保護效應的假象。</li>" +
          "<li><strong>婦女健康倡議 (WHI) 隨機對照試驗 (RCT)：</strong>把超過一萬六千名更年期女性隨機分配至 HRT 組或安慰劑組，消除了生活習慣偏差後，結果顯示 HRT <strong>並無預防冠心病作用</strong>，反而略微增加冠心病、中風及血栓風險，促使臨床指南迅速修訂。</li>" +
          "</ul>"
        ),
        deeperTitle: L("Go deeper: observational cohorts vs RCTs in the HRT and CHD debate", "もっと深く: HRTとCHDにおける観察研究 vs RCTの評価", "深入探討：HRT 與冠心病爭議中的觀察研究與 RCT"),
        deeper: L(
          "<p><strong>Why did two respected study designs disagree?</strong> Observational epidemiology detects associations in large populations quickly, but cannot guarantee that exposed and unexposed groups share identical baseline health, diet, income and healthcare access. A <strong>double-blind randomised controlled trial (RCT)</strong> distributes known and unknown confounders equally between treatment and placebo groups.</p>" +
          "<table>" +
          "<tr><th>Evidence type</th><th>Control of confounding</th><th>Conclusion on HRT &amp; CHD</th></tr>" +
          "<tr><td><strong>Observational cohorts</strong></td><td>Weak — relies on statistical adjustment; vulnerable to healthy-user bias</td><td>Apparent ~35–50% lower CHD risk (spurious correlation)</td></tr>" +
          "<tr><td><strong>Women's Health Initiative RCT</strong></td><td>Strong — randomisation + placebo + blinding balance lifestyle/income factors</td><td>No CHD benefit; slight increase in CHD, stroke &amp; blood clots</td></tr>" +
          "</table>" +
          "<div class=\"note\">In Paper 2 NOS evaluation questions, explicitly name <strong>healthy-user confounding bias</strong> in observational cohorts, <strong>randomisation and placebo control</strong> in the WHI RCT, and note that correlation does not prove causation.</div>",
          "<p><strong>2つの研究デザインで結論が分かれた理由：</strong>観察研究は多くの人のデータを素早く集められますが、生活習慣・所得・健康意識などの違いを完全には揃えられません。一方、<strong>二重盲検無作為化比較試験 (RCT)</strong> は既知・未知の交絡因子を両群で均等にします。</p>" +
          "<table>" +
          "<tr><th>研究手法</th><th>交絡因子の統制</th><th>HRTとCHDに関する結論</th></tr>" +
          "<tr><td><strong>観察コホート研究</strong></td><td>弱い（健康利用者バイアスが残りやすい）</td><td>見かけ上CHDリスク低下（擬似相関）</td></tr>" +
          "<tr><td><strong>WHI RCT</strong></td><td>強い（無作為化＋プラセボ＋盲検化）</td><td>CHD予防効果なし、むしろわずかなリスク増加</td></tr>" +
          "</table>" +
          "<div class=\"note\">NOSの評価問題では、観察研究における「健康利用者バイアス（交絡）」と、WHI RCTにおける「無作為化・プラセボ対照」を対比させ、「相関は因果を証明しない」と述べましょう。</div>",
          "<p><strong>為何兩種研究方法得出相反結論？</strong>觀察性流行病學雖能追蹤龐大樣本，卻無法保證治療組與對照組在社經地位、運動和就醫習慣上完全一致；<strong>雙盲隨機對照試驗 (RCT)</strong> 則把已知與未知的混淆因素均等分配至藥物組與安慰劑組。</p>" +
          "<table>" +
          "<tr><th>證據類型</th><th>對混淆變量的控制</th><th>關於 HRT 與冠心病的結論</th></tr>" +
          "<tr><td><strong>觀察性隊列研究</strong></td><td>較弱 — 依賴統計校正，易受健康使用者偏差影響</td><td>表面呈現冠心病風險下降（偽相關）</td></tr>" +
          "<tr><td><strong>WHI 隨機對照試驗</strong></td><td>極強 — 隨機分組 ＋ 安慰劑 ＋ 盲測平衡生活與社經因素</td><td>無預防冠心病益處；冠心病、中風及血栓風險略升</td></tr>" +
          "</table>" +
          "<div class=\"note\">在 NOS 評估題中，務必具體指出觀察研究的「健康使用者混淆偏差」與 WHI 試驗的「隨機分組與安慰劑對照」，並說明相關性不等於因果關係。</div>"
        )
      }
    ],

    natureOfScience: [
      L("<strong>Evaluating causal claims (HRT and CHD):</strong> Early observational cohort studies suffered from healthy-user confounding bias, falsely suggesting HRT prevented coronary heart disease. Randomised controlled trials (Women's Health Initiative) eliminated confounding via random assignment and placebo control, reversing clinical practice.",
        "<strong>因果関係の評価（HRTと冠動脈性心疾患）：</strong>初期の観察研究は健康利用者バイアスという交絡の影響を受け、HRTがCHDを防ぐと誤認されました。WHIの無作為化比較試験 (RCT) が交絡を排除して保護効果を否定し、医療指針を改めました。",
        "<strong>評估因果推論（HRT 與冠心病）：</strong>早期觀察性隊列研究受健康使用者混淆偏差影響，誤以為 HRT 能預防冠心病；婦女健康倡議隨機對照試驗 (RCT) 透過隨機分組與安慰劑對照消除混淆偏差，逆轉了臨床建議。"),
      L("<strong>Ethics and technology in IVF:</strong> Assisted reproductive technologies raise ethical considerations regarding informed consent, superovulation risks, genetic screening and fate of surplus embryos, requiring careful balance between reproductive autonomy and regulation.",
        "<strong>IVFにおける倫理と技術：</strong>体外受精などの生殖補助医療では、インフォームドコンセント、過排卵刺激のリスク、胚の遺伝的選別や余剰胚の扱いなど、科学的知見と倫理的規制の両立が求められます。",
        "<strong>體外受精 (IVF) 中的倫理與科技：</strong>輔助生殖技術涉及知情同意、超數排卵藥物風險、胚胎基因篩查及剩餘胚胎處置等倫理考量，需要在醫學成效與監管規範之間取得平衡。")
    ],

    keyTerms: [
      { term: L("asexual vs sexual reproduction", "無性生殖と有性生殖", "無性生殖與有性生殖"),
        def: L("Asexual reproduction produces genetically identical offspring from one parent via mitosis; sexual reproduction combines haploid gametes produced by meiosis from two parents to generate genetic variation.",
          "無性生殖は1つの親から体細胞分裂で遺伝的に同一の子を作り、有性生殖は減数分裂で作られた単相配偶子の合体により遺伝的多様性を生み出す。",
          "無性生殖由單一親本經有絲分裂產生遺傳相同的後代；有性生殖則透過減數分裂產生單倍體配子並融合，產生遺傳變異。"),
        ahl: false },
      { term: L("scrotum", "陰嚢", "陰囊"),
        def: L("The external pouch containing the male testes, keeping them ~2–3 °C cooler than core body temperature for optimal spermatogenesis.",
          "精巣を収める体外の袋で、精子形成に適した深部体温より約2〜3 °C低い温度を保つ。",
          "位於體外容納睪丸的囊袋，使其溫度較核心體溫低約 2–3 °C，最適合精子生成。"),
        ahl: false },
      { term: L("epididymis", "精巣上体", "附睪"),
        def: L("Coiled tube adjacent to each testis where newly formed sperm mature, gain motility and are stored prior to ejaculation.",
          "精巣に隣接するコイル状の管で、精子が運動性を獲得し射精まで貯蔵される場所。",
          "緊貼睪丸的盤曲管道，供新生成的精子成熟、獲得運動能力並在射精前暫存。"),
        ahl: false },
      { term: L("seminal vesicle and prostate gland", "精嚢と前立腺", "精囊與前列腺"),
        def: L("Male accessory glands secreting seminal fluids rich in fructose (energy for sperm) and alkaline buffers that neutralise acidity and activate sperm.",
          "精子のエネルギー源である果糖や、酸性を中和し精子を活性化するアルカリ性液を分泌する男性の付属腺。",
          "分泌富含果糖（供精子作能源）及鹼性緩衝液的男性附屬腺體，用以中和酸性並活化精子。"),
        ahl: false },
      { term: L("oviduct", "輸卵管", "輸卵管"),
        def: L("Ciliated tube connecting ovary and uterus; the normal site of human fertilisation and transport of the early embryo.",
          "卵巣と子宮を結ぶ線毛のある管で、ヒトにおける通常の受精の場であり初期胚を運ぶ。",
          "連接卵巢與子宮的具纖毛管道，是人類正常受精並把早期胚胎送往子宮的部位。"),
        ahl: false },
      { term: L("FSH and LH", "FSHとLH", "FSH 與 LH"),
        def: L("Anterior pituitary gonadotropins: FSH stimulates follicle maturation and oestradiol secretion; the mid-cycle LH surge triggers ovulation and forms the corpus luteum.",
          "脳下垂体前葉から分泌される性腺刺激ホルモン。FSHは卵胞発育を促し、LHサージは排卵と黄体形成を引き起こす。",
          "垂體前葉分泌的促性腺激素：FSH 促進卵泡發育與雌二醇分泌；週期中段的 LH 高峰觸發排卵並形成黃體。"),
        ahl: false },
      { term: L("oestradiol and progesterone", "エストラジオールとプロゲステロン", "雌二醇與孕酮"),
        def: L("Ovarian (and placental) steroid hormones: oestradiol rebuilds the endometrium and triggers the LH surge at high levels; progesterone maintains the endometrium and suppresses FSH/LH.",
          "卵巣（および胎盤）から分泌されるステロイドホルモン。エストラジオールは内膜を増殖させ高濃度でLHサージを起こし、プロゲステロンは内膜を維持しFSH/LHを抑える。",
          "卵巢（及胎盤）分泌的類固醇激素：雌二醇重建並增厚子宮內膜且於高閾值觸發 LH 高峰；孕酮維持內膜並抑制 FSH/LH。"),
        ahl: false },
      { term: L("in vitro fertilisation (IVF)", "体外受精 (IVF)", "體外受精 (IVF)"),
        def: L("Fertility treatment using FSH superovulation, egg retrieval, external fertilisation in culture, and progesterone/oestradiol support for embryo transfer.",
          "FSHによる過排卵誘発、採卵、培養皿での受精、プロゲステロン等による内膜維持を行って胚移植する不妊治療法。",
          "利用 FSH 超數排卵、取卵、培養皿體外受精及補充孕酮／雌二醇維持內膜以進行胚胎移植的輔助生殖治療。"),
        ahl: false },
      { term: L("pollination vs fertilisation", "受粉と受精", "傳粉與受精"),
        def: L("Pollination is transfer of pollen from anther to stigma; fertilisation is later fusion of haploid male and female gamete nuclei inside an ovule.",
          "受粉は葯から柱頭への花粉の移動であり、受精はその後に胚珠内で精核と卵核が合体することである。",
          "傳粉是花粉由花藥轉移至柱頭；受精則是其後雄配子核與雌配子核在胚珠內融合。"),
        ahl: false },
      { term: L("self-incompatibility", "自家不和合性", "自交不親和性"),
        def: L("A biochemical mechanism controlled by S-gene alleles that blocks germination or tube growth of self-pollen to enforce cross-pollination.",
          "S遺伝子の対立遺伝子の一致を認識し、自己の花粉の発芽や花粉管伸長を止めて他家受粉を確実にする生化学的機構。",
          "由 S 基因等位基因控制的生化識別機制，阻斷自花花粉萌發或花粉管生長以促進異花傳粉。"),
        ahl: false },
      { term: L("gibberellin", "ジベレリン", "赤黴素"),
        def: L("Plant hormone released by an imbibed seed embryo that induces amylase synthesis in the aleurone layer to hydrolyse starch during germination.",
          "吸水した種子の胚が放出し、糊粉層でアミラーゼ合成を誘導して発芽時のデンプン分解を促す植物ホルモン。",
          "吸水後由種子胚釋放的植物激素，誘導糊粉層合成澱粉酶，於萌發時水解澱粉。"),
        ahl: false },
      { term: L("GnRH (gonadotropin-releasing hormone)", "GnRH（性腺刺激ホルモン放出ホルモン）", "促性腺激素釋放激素 (GnRH)"),
        def: L("Hypothalamic hormone whose increased pulsatile release initiates puberty by stimulating anterior pituitary LH and FSH secretion.",
          "視床下部から拍動性に分泌され、脳下垂体前葉からのLH・FSH分泌を促して思春期を開始させるホルモン。",
          "下丘腦分泌的激素，青春期時脈衝分泌增加，刺激垂體前葉釋放 LH 與 FSH。"),
        ahl: true },
      { term: L("spermatogenesis vs oogenesis", "精子形成と卵形成", "精子發生與卵子發生"),
        def: L("Meiotic gametogenesis pathways: continuous equal division producing 4 small sperm per cell vs foetal-initiated unequal division producing 1 large ovum and polar bodies.",
          "減数分裂による配偶子形成。思春期以降連続し均等分裂で4個の精子を作る精子形成と、胎児期に始まり不均等分裂で1個の大きな卵を作る卵形成。",
          "減數分裂配子形成途徑：持續均等分裂每細胞產生 4 個小精子，對比胎兒期啟動且不均等分裂產生 1 枚大卵及極體。"),
        ahl: true },
      { term: L("acrosome and cortical reactions", "先体反応と表層反応", "頂體反應與皮層反應"),
        def: L("Acrosome enzymes digest a path through the zona pellucida; cortical granule exocytosis after first sperm fusion hardens the zona pellucida to block polyspermy.",
          "先体酵素が透明帯を溶かして侵入を助け、最初の精子融合後の表層反応が透明帯を硬化させて多精を防ぐ。",
          "頂體酶消化穿過透明帶；首個精子融合後的皮層反應硬化透明帶並消除受體，防止多精受精。"),
        ahl: true },
      { term: L("blastocyst", "胚盤胞", "囊胚"),
        def: L("Hollow ~day-5 embryo containing an inner cell mass (forming the embryo), fluid cavity and outer trophoblast (which implants and forms the placenta).",
          "受精5日目の胚で、胚になる内細胞塊、胞胚腔、および着床して胎盤を作る栄養芽層からなる。",
          "約第 5 天的中空胚胎結構，包含內細胞團（發育成胚胎）、液體腔與外層滋養層（著床並形成胎盤）。"),
        ahl: true },
      { term: L("human chorionic gonadotropin (hCG)", "ヒト絨毛性ゴナドトロピン (hCG)", "人絨毛膜促性腺激素 (hCG)"),
        def: L("Hormone secreted by the trophoblast/embryo that maintains the corpus luteum and progesterone output in early pregnancy; detected by monoclonal antibody pregnancy tests.",
          "栄養芽層が分泌し、妊娠初期の黄体とプロゲステロン分泌を維持するホルモン。モノクローナル抗体妊娠検査薬で検出される。",
          "滋養層分泌的激素，於懷孕初期維持黃體與孕酮分泌；單克隆抗體驗孕試紙即檢測尿液中的 hCG。"),
        ahl: true },
      { term: L("oxytocin", "オキシトシン", "催產素"),
        def: L("Posterior pituitary hormone stimulating uterine smooth-muscle contractions during childbirth in a positive feedback loop triggered by cervical stretch.",
          "脳下垂体後葉から分泌され、子宮頸部の伸展刺激による正のフィードバックで子宮筋収縮を増幅して分娩を促すホルモン。",
          "垂體後葉分泌的激素，在子宮頸牽張觸發的正反饋迴路中增強子宮平滑肌收縮以完成分娩。"),
        ahl: true }
    ],

    misconceptions: [
      { wrong: L("Pollination and fertilisation in flowering plants mean the same process.",
          "植物の受粉と受精は同じ過程を指す言葉である。",
          "開花植物的傳粉與受精是指同一個過程。"),
        right: L("Pollination is only the transfer of pollen from an anther to a stigma. Fertilisation occurs later when a pollen tube grows to an ovule and male and female gamete nuclei fuse.",
          "受粉は花粉が葯から柱頭へ運ばれるだけの過程であり、その後に花粉管が胚珠へ伸びて精核と卵核が合体するのが受精です。",
          "傳粉只是花粉從花藥轉移到柱頭；受精則是在花粉管長入胚珠後，雄配子核與雌配子核融合的過程。"),
        ahl: false },
      { wrong: L("Seed dispersal is just another term for pollination.",
          "種子散布とは受粉の別名にすぎない。",
          "種子傳播只是傳粉的另一種說法。"),
        right: L("Pollination transfers haploid pollen before fertilisation; seed dispersal moves mature diploid seeds (containing an embryo) away from the parent plant after fertilisation to reduce competition.",
          "受粉は受精前の花粉の移動、種子散布は受精後にできた種子（胚を含む）を親株から離して競争を避ける過程であり、まったく別です。",
          "傳粉在受精前轉移單倍體花粉；種子傳播則在受精後把成熟二倍體種子散離親本以減少競爭。"),
        ahl: false },
      { wrong: L("Oestradiol always inhibits FSH and LH secretion by negative feedback throughout the menstrual cycle.",
          "エストラジオールは月経周期を通じて常に負のフィードバックでFSHとLHを抑制し続ける。",
          "雌二醇在整個月經週期中一直透過負反饋抑制 FSH 與 LH 分泌。"),
        right: L("Low to moderate oestradiol inhibits FSH/LH, but sustained high oestradiol from a mature follicle switches to positive feedback, triggering the mid-cycle LH surge and ovulation.",
          "低〜中等度では負のフィードバックですが、成熟卵胞により高濃度のエストラジオールが持続すると正のフィードバックに切り替わり、排卵を促すLHサージを起こします。",
          "低至中等濃度雌二醇確為負反饋，但當成熟卵泡使雌二醇持續高於高閾值時，會逆轉為正反饋，觸發排卵前的 LH 高峰。"),
        ahl: false },
      { wrong: L("Human fertilisation takes place inside the uterus, where sperm first meet the egg.",
          "ヒトの受精は、精子と卵が最初に出会う子宮の中で起こる。",
          "人類受精在子宮內發生，精子在子宮與卵子相遇。"),
        right: L("Fertilisation normally occurs in the oviduct (fallopian tube); the resulting zygote undergoes mitotic cleavage on its way to implant in the uterus as a blastocyst.",
          "受精は通常、輸卵管内で起こります。生じた接合子は卵割しながら子宮へ移動し、胚盤胞となって着床します。",
          "人類受精通常發生在輸卵管內；受精卵一邊進行有絲卵裂一邊移向子宮，再以囊胚階段著床。"),
        ahl: false },
      { wrong: L("The acrosome reaction blocks polyspermy by destroying extra sperm outside the egg.",
          "先体反応は卵の外で余分な精子を破壊することによって多精を防ぐ。",
          "頂體反應在卵子外破壞多餘精子，從而防止多精受精。"),
        right: L("The acrosome reaction digests a path through the zona pellucida to allow entry; it is the cortical reaction—exocytosis of cortical granules after the first sperm fuses—that hardens the zona pellucida and blocks polyspermy.",
          "先体反応は透明帯を溶かして精子の侵入を助ける反応です。多精を防ぐのは、最初の精子が融合した後に表層顆粒が放出されて透明帯を硬化させる表層反応です。",
          "頂體反應負責消化透明帶讓精子進入；真正防止多精受精的是首個精子融合後，皮層顆粒胞吐引發的皮層反應，令透明帶變硬並消除受體。"),
        ahl: true },
      { wrong: L("Maternal blood flows directly into the foetus through the placenta to deliver oxygen and nutrients.",
          "母体の血液は胎盤を通って胎児の血管へ直接流れ込み、酸素や栄養を届ける。",
          "母體血液經胎盤直接流入胎兒血管以輸送氧氣和養分。"),
        right: L("Maternal and foetal blood never mix; they stay separated by the selective placental barrier across the chorionic villi, exchanging O₂, CO₂, nutrients, urea and IgG antibodies across membrane layers.",
          "母体血と胎児血が直接混ざることはありません。絨毛膜絨毛の選択的な胎盤関門を隔てて、拡散・促進拡散・能動輸送・エンドサイトーシスにより物質を交換します。",
          "母血與胎兒血永不直接混合；兩者被絨毛膜絨毛的選擇性胎盤屏障分隔，透過擴散、易化擴散、主動運輸及胞吞交換物質。"),
        ahl: true }
    ],

    beyondSyllabus: [
      L("Detailed steps of plant double fertilisation (naming polar nuclei and triploid 3n endosperm formation mechanics) are not required.",
        "植物の重複受精の詳細（極核や3n胚乳形成の細かい機構）は試験範囲外です。",
        "不要求背誦植物雙受精的詳細步驟（如極核名稱及三倍體 3n 胚乳形成機制）。"),
      L("Detailed receptor names or biochemistry of Sertoli and Leydig cells in the testes are not required.",
        "精巣のセルトリ細胞やライディッヒ細胞の受容体詳細などは不要です。",
        "不要求學習睪丸內支持細胞 (Sertoli) 或間質細胞 (Leydig) 的受體與詳細生化機制。"),
      L("Foetal circulatory shunts (foramen ovale, ductus arteriosus, ductus venosus) and neonatal circulatory switching are beyond the syllabus.",
        "胎児循環のバイパス構造（卵円孔・動脈管・静脈管）と出生時の切り替わりは不要です。",
        "不要求學習胎兒循環分流結構（卵圓孔、動脈導管、靜脈導管）及出生時循環轉變。"),
      L("The three clinical stages of labour (dilation, expulsion, placental delivery) and detailed hormonal pharmacology of contraceptive pills are not required.",
        "分娩の3段階（開口期・娩出期・後産期）や経口避妊薬の薬理学的詳細は範囲外です。",
        "不要求記憶分娩的三個臨床產程或避孕藥的詳細藥理機制。"),
      L("Hybridoma fusion steps for producing monoclonal antibodies are no longer required here (focus only on how free and immobilised anti-hCG antibodies detect hCG on a pregnancy test strip).",
        "モノクローナル抗体の作製手順（ハイブリドーマ法）は範囲外です（妊娠検査薬でのhCG検出機構のみ理解してください）。",
        "不需要背誦製備單克隆抗體的雜交瘤步驟（只需掌握驗孕棒如何利用游離及固定化單克隆抗體檢測 hCG）。")
    ],

    links: [
      { to: "D2.1", why: L("Meiosis halves chromosome number and creates variation for sexual life cycles; unequal cytokinesis explains why oogenesis forms one large ovum and tiny polar bodies.", "減数分裂は有性生活環のために染色体数を半減し変異を作り、不均等細胞質分裂が卵形成で1個の大きな卵と極体を生じる理由を説明します。", "減數分裂為有性生命週期把染色體減半並產生變異；不均等胞質分裂解釋了為何卵子發生只形成一枚大卵和極體。") },
      { to: "C2.1", why: L("Oestradiol, progesterone and testosterone are hydrophobic steroid hormones acting via intracellular transcription-factor receptors in target tissues such as the endometrium.", "エストラジオール・プロゲステロン・テストステロンは疎水性のステロイドホルモンであり、子宮内膜などの細胞内受容体に結合して遺伝子発現を調節します。", "雌二醇、孕酮和睪酮屬疏水性類固醇激素，透過結合子宮內膜等靶細胞內的轉錄因子受體發揮作用。") },
      { to: "D3.2", why: L("Fusion of haploid gametes initiates Mendelian inheritance, while plant S-gene alleles demonstrate multiple-allele inheritance.", "単相配偶子の合体からメンデル遺伝が始まり、植物のS遺伝子は複対立遺伝子の代表例です。", "單倍體配子融合開啟孟德爾遺傳，而植物 S 基因正體現複等位基因的遺傳模式。") },
      { to: "C3.2", why: L("Maternal IgG antibodies cross the placenta by endocytosis to provide temporary passive immunity, and monoclonal antibodies drive hCG pregnancy tests.", "母体のIgG抗体が胎盤を越えて受動免疫を与え、モノクローナル抗体がhCG妊娠検査薬に使われます。", "母體 IgG 抗體藉胞吞越過胎盤提供暫時被動免疫，而單克隆抗體則用於 hCG 驗孕測試。") },
      { to: "D4.1", why: L("Genetic variation produced by sexual reproduction and cross-pollination supplies raw material for natural selection, unlike clonal asexual reproduction.", "有性生殖や他家受粉が生む遺伝的変異は、クローンを増やす無性生殖と異なり、自然選択の材料となります。", "有性生殖及異花傳粉產生的遺傳變異為自然選擇提供原材料，與無性繁殖產生相同無性系不同。") }
    ],

    questions: [
      {
        id: "d3-1-q01", type: "mcq", ahl: false, difficulty: 1, ref: "D3.1.1–2", paper: "1A",
        stem: L("Which statement correctly contrasts sexual and asexual reproduction in eukaryotes?",
          "真核生物における有性生殖と無性生殖を正しく対比している記述はどれか。",
          "下列哪項陳述正確對比真核生物的有性生殖與無性生殖？"),
        options: [
          L("Sexual reproduction uses meiosis and gamete fusion to produce genetically varied offspring, whereas asexual reproduction uses mitosis to produce genetically identical clones.",
            "有性生殖は減数分裂と配偶子の合体により遺伝的に多様な子を作り、無性生殖は体細胞分裂により遺伝的に同一のクローンを作る。",
            "有性生殖透過減數分裂及配子融合產生具遺傳變異的後代，而無性生殖透過有絲分裂產生遺傳相同的無性繁殖系。"),
          L("Asexual reproduction requires two parents and generates more genetic variation than sexual reproduction.",
            "無性生殖は2個体の親を必要とし、有性生殖より多くの遺伝的変異を生じる。",
            "無性生殖需要兩個親本，並比有性生殖產生更多遺傳變異。"),
          L("Sexual reproduction produces diploid gametes by mitosis so the zygote remains haploid.",
            "有性生殖は体細胞分裂で複相の配偶子を作るため、接合子は単相のまま保たれる。",
            "有性生殖以有絲分裂產生二倍體配子，令受精卵保持單倍體。"),
          L("Asexual reproduction always requires a higher energy cost to find mates than sexual reproduction.",
            "無性生殖は常に有性生殖よりも相手を探すためのエネルギーコストが高い。",
            "無性生殖總是比有性生殖消耗更多能量來尋找配偶。")
        ],
        answer: 0,
        explanation: L(
          "A is correct: sexual reproduction relies on meiosis (halving chromosome number to n and shuffling alleles) plus fertilisation (restoring 2n), creating variation, whereas asexual mitosis produces clones quickly with low cost. B reverses the two, C confuses ploidy/division type, and D reverses mate-finding cost.",
          "Aが正解です。有性生殖は減数分裂と受精によって2nを保ちつつ変異を生み、無性生殖は体細胞分裂で低コストにクローンを作ります。B・C・Dは特徴を逆または誤って述べています。",
          "A 正確：有性生殖結合減數分裂與受精以產生遺傳變異，無性生殖則藉有絲分裂低耗能產生無性繁殖系。B、C 及 D 在親代數目、倍性或能量成本上均有誤。"
        )
      },
      {
        id: "d3-1-q02", type: "match", ahl: false, difficulty: 1, ref: "D3.1.4", paper: "1A",
        stem: L("Match each human male or female reproductive structure with its primary function.",
          "ヒトの生殖器の各構造と、その主な働きを組み合わせなさい。",
          "把人類男女生殖系統各結構與其主要功能配對。"),
        pairs: [
          { left: L("Epididymis", "精巣上体", "附睪"),
            right: L("Site where sperm gain motility and are stored prior to ejaculation", "精子が運動性を獲得し射精まで貯蔵される", "供精子成熟、獲得運動能力並於射精前儲存") },
          { left: L("Seminal vesicle", "精嚢", "精囊"),
            right: L("Secretes alkaline fluid rich in fructose to fuel sperm ATP synthesis", "精子のATP産生源となる果糖を含むアルカリ性液を分泌する", "分泌富含果糖的鹼性液體為精子提供 ATP 能量") },
          { left: L("Oviduct", "輸卵管", "輸卵管"),
            right: L("Normal site of fertilisation; sweeps egg or zygote toward the uterus", "通常の受精の場であり、卵や接合子を子宮へ運ぶ", "正常受精地點，並把卵子或受精卵送往子宮") },
          { left: L("Cervix", "子宮頸部", "子宮頸"),
            right: L("Muscular ring between uterus and vagina that regulates sperm entry and dilates at birth", "子宮と膣の間の筋性の輪で、精子の通過を調節し出産時に開く", "位於子宮與陰道之間的肌肉環，調節精子進入並於分娩時擴張") }
        ],
        explanation: L(
          "Sperm mature and gain motility in the epididymis, receive fructose-rich fluid from the seminal vesicles, meet the oocyte in the oviduct for fertilisation, and pass through the cervix to enter the uterus.",
          "精子は精巣上体で成熟し、精嚢から果糖を含む液を受け取り、輸卵管で受精し、子宮頸部は子宮と膣をつなぎます。",
          "精子在附睪成熟，獲精囊提供富含果糖的液體，在輸卵管與卵子受精，而子宮頸連接子宮與陰道。"
        )
      },
      {
        id: "d3-1-q03", type: "mcq", ahl: false, difficulty: 2, ref: "D3.1.3", paper: "1A",
        stem: L("Which comparison between male and female gametes applies accurately to BOTH animals and flowering plants?",
          "動物と被子植物の両方に当てはまる、雄性配偶子と雌性配偶子の比較はどれか。",
          "下列哪項關於雄性配子與雌性配子的比較同時適用於動物與開花植物？"),
        options: [
          L("Male gametes are produced in much larger numbers and contain far fewer energy reserves than female gametes.",
            "雄性配偶子は雌性配偶子よりはるかに多数作られ、内部のエネルギー貯蔵ははるかに少ない。",
            "雄性配子的產生數量遠多於雌性配子，且體內能量儲備遠少於雌性配子。"),
          L("Both animal and flowering-plant male gametes swim independently using flagella to reach the egg.",
            "動物でも被子植物でも、雄性配偶子は鞭毛を使って自力で泳いで卵に到達する。",
            "不論動物或開花植物，雄性配子都使用鞭毛獨立游向卵細胞。"),
          L("Female gametes are smaller and more numerous than male gametes to maximise dispersal.",
            "雌性配偶子は散布を増やすため、雄性配偶子より小さく数が多い。",
            "雌性配子體積更小且數量更多，以增加散播機會。"),
          L("Neither male nor female gametes carry stored nutrients in plants or animals.",
            "植物でも動物でも、雄性・雌性配偶子のどちらも栄養を貯蔵しない。",
            "植物與動物的雄性及雌性配子皆不儲存養分。")
        ],
        answer: 0,
        explanation: L(
          "A is correct: in both animals and flowering plants, male gametes are small, minimal in food reserves and produced in huge numbers, whereas female gametes are large, non-motile and backed by rich energy stores. B is wrong because flowering-plant male gametes lack flagella and travel inside a pollen tube. C and D reverse size/number and nutrient storage.",
          "Aが正解です。動植物ともに雄性配偶子は小さく栄養が少なく大量に作られ、雌性配偶子は大きく少数です。Bは被子植物の精細胞に鞭毛がない点で誤りです。",
          "A 正確：在動物與開花植物中，雄性配子均體積小、儲能極少且數量龐大，而雌性配子體積大、數量少且具豐富營養儲備。B 錯誤，因開花植物雄核無鞭毛而是由花粉管輸送。"
        )
      },
      {
        id: "d3-1-q04", type: "multi", ahl: false, difficulty: 2, ref: "D3.1.9", paper: "1A",
        stem: L("Which features are characteristic of an insect-pollinated flower? Select all that apply.",
          "虫媒花の特徴として当てはまるものはどれか。すべて選びなさい。",
          "下列哪些是蟲媒花的特徵？選出所有適用者。"),
        options: [
          L("Large, brightly coloured petals and scent/nectar guides", "大きく鮮やかな花弁と香り・蜜標", "大片鮮豔的花瓣與氣味／蜜導"),
          L("Sticky or spiky pollen grains produced in moderate amounts", "粘着性や突起をもつ花粉粒", "具黏性或刺狀的花粉粒"),
          L("Anthers and sticky stigma enclosed inside the flower petal cup", "花の内側に配置された葯と粘着性の柱頭", "花藥與黏性柱頭位於花冠內部"),
          L("Long feathery stigmas hanging far outside tiny green flowers", "小さな緑色の花の外に大きく垂れ下がった羽毛状の柱頭", "伸出細小綠色花朵外的大型羽毛狀柱頭")
        ],
        answer: [0, 1, 2],
        explanation: L(
          "A, B and C are insect-pollination adaptations: conspicuous petals and nectar attract insects, enclosed anthers/stigma brush against insect bodies, and sticky/spiky pollen adheres to insects. D describes a wind-pollinated flower.",
          "A・B・Cは虫媒花の適応です。D（小さく緑色の花と外に出た羽毛状の柱頭）は風媒花の特徴です。",
          "A、B 和 C 皆為蟲媒花適應；D 是風媒花的特徵。"
        )
      },
      {
        id: "d3-1-q05", type: "order", ahl: false, difficulty: 2, ref: "D3.1.12", paper: "1A",
        stem: L("Arrange the events of cereal seed germination in the correct sequence after the dry seed enters moist, warm, well-aerated soil.",
          "乾燥した穀物の種子が暖かく湿った通気性のよい土に入った後の発芽の過程を、正しい順に並べなさい。",
          "乾燥的穀物種子進入濕潤、溫暖且通氣良好的土壤後，把萌發事件按正確先後排列。"),
        items: [
          L("Water is absorbed by the seed, rehydrating tissues and swelling the embryo", "種子が吸水し、組織が再水和して胚が膨らむ", "種子吸水，組織重新水合並使胚膨脹"),
          L("The embryo synthesises and releases gibberellin", "胚がジベレリンを合成・放出する", "胚合成並釋放赤黴素"),
          L("Gibberellin diffuses to the aleurone layer and induces amylase synthesis", "ジベレリンが糊粉層へ拡散し、アミラーゼの合成を誘導する", "赤黴素擴散至糊粉層並誘導合成澱粉酶"),
          L("Amylase hydrolyses stored starch into maltose and glucose", "アミラーゼが貯蔵デンプンをマルトースやグルコースへ加水分解する", "澱粉酶把儲藏澱粉水解為麥芽糖與葡萄糖"),
          L("Glucose fuels aerobic respiration (using O₂) to provide ATP for embryo growth", "グルコースがO₂を用いた有気呼吸に使われ、胚の成長のためのATPを供給する", "葡萄糖用於消耗 O₂ 的有氧呼吸，為胚生長提供 ATP")
        ],
        explanation: L(
          "Imbibition of water comes first, triggering gibberellin release from the embryo → amylase induction in the aleurone layer → starch hydrolysis to sugars → aerobic respiration supplying ATP for radicle and plumule growth.",
          "吸水 → 胚からのジベレリン放出 → 糊粉層でのアミラーゼ合成 → デンプン分解 → 有気呼吸によるATP供給、の順に進行します。",
          "依序為：吸水復水 → 胚釋放赤黴素 → 糊粉層合成澱粉酶 → 水解澱粉為糖 → 有氧呼吸供應 ATP 促進胚生長。"
        )
      },
      {
        id: "d3-1-q06", type: "mcq", ahl: false, difficulty: 2, ref: "D3.1.10–11", paper: "1A",
        stem: L("In a wildflower species with an S-gene self-incompatibility system, a stigma has genotype S₁S₂. Pollen from another plant carries either S₁ or S₃. What will happen after pollination?",
          "S遺伝子による自家不和合性をもつ野生植物で、柱頭の遺伝子型が S₁S₂ であった。別個体由来の S₁ 花粉と S₃ 花粉が柱頭に付いた場合、受粉後に何が起こるか。",
          "在具備 S 基因自交不親和性的野花物種中，柱頭基因型為 S₁S₂。來自另一植株帶有 S₁ 或 S₃ 的花粉落於柱頭後，會發生甚麼事？"),
        options: [
          L("S₁ pollen is biochemically blocked on the stigma/style, whereas S₃ pollen grows a pollen tube to fertilise an ovule.",
            "S₁花粉は柱頭・花柱で生化学的に阻止されるが、S₃花粉は花粉管を伸ばして胚珠を受精させる。",
            "S₁ 花粉在柱頭／花柱被生化阻斷，而 S₃ 花粉能長出花粉管並使胚珠受精。"),
          L("Both S₁ and S₃ pollen germinate normally because they came from a different individual.",
            "別個体由来であるため、S₁花粉もS₃花粉も両方正常に発芽する。",
            "由於來自另一植株，S₁ 與 S₃ 花粉皆可正常萌發。"),
          L("S₁ pollen fertilises the ovule faster because it matches the maternal stigma allele.",
            "柱頭の対立遺伝子と一致するため、S₁花粉の方が速く受精する。",
            "S₁ 花粉因與母本柱頭等位基因吻合而更快完成受精。"),
          L("Neither S₁ nor S₃ pollen can germinate because the stigma already carries two S-alleles.",
            "柱頭がすでに2つのS対立遺伝子をもつため、S₁もS₃も発芽できない。",
            "由於柱頭已有兩個 S 等位基因，S₁ 與 S₃ 皆無法萌發。")
        ],
        answer: 0,
        explanation: L(
          "A is correct: self-incompatibility recognises S-alleles biochemically regardless of whether the pollen came from the same flower or another plant sharing that allele. Because S₁ matches S₁ in S₁S₂, S₁ is rejected; S₃ does not match S₁ or S₂, so it grows a pollen tube and promotes cross-fertilisation.",
          "Aが正解です。S遺伝子による認識は花粉と柱頭の対立遺伝子の一致で決まるため、柱頭と同じS₁をもつ花粉は拒絶され、異なるS₃のみが受精できます。",
          "A 正確：自交不親和性按 S 等位基因匹配度作生化識別。S₁ 與柱頭 S₁S₂ 中的 S₁ 相同而被拒絕，而不同的 S₃ 則可長出花粉管完成異交受精。"
        )
      },
      {
        id: "d3-1-q07", type: "short", ahl: false, difficulty: 3, ref: "D3.1.5", paper: "1B", commandTerm: "Explain", marks: 5,
        stem: L("The graph shows blood hormone levels across a 28-day menstrual cycle. (a) Identify which hormone spikes sharply on Day 13–14 and state its immediate effect on the ovary. (b) Explain how oestradiol regulates pituitary hormones differently on Day 7 versus Day 13. (c) Explain why menstruation begins again around Day 1 if fertilisation has not occurred.",
          "グラフは28日間の月経周期における血中ホルモン濃度の変化を示している。(a) 13〜14日目に急上昇するホルモンを特定し、卵巣に対する直接の効果を述べなさい。(b) 7日目と13日目でエストラジオールが下垂体ホルモンをどのように異なる形で調節するか説明しなさい。(c) 受精しなかった場合に1日目頃に再び月経が始まる理由を説明しなさい。",
          "圖表顯示 28 天月經週期內的血液激素水平變化。(a) 辨別第 13–14 天急升的激素並說明其對卵巢的直接作用。(b) 解釋雌二醇在第 7 天與第 13 天如何以不同方式調控垂體激素。(c) 解釋若未受精，為何約在第 1 天會再次出現月經。"),
        data: L(cycleDataSvg("en"), cycleDataSvg("ja"), cycleDataSvg("zh")),
        markscheme: [
          L("(a) Luteinising hormone (LH); triggers ovulation (rupture of mature follicle and release of oocyte into oviduct)",
            "(a) 黄体形成ホルモン (LH)；排卵（成熟卵胞の破裂と卵母細胞の放出）を引き起こす",
            "(a) 黃體生成素 (LH)；觸發排卵（成熟卵泡破裂並排出卵母細胞至輸卵管）"),
          L("(b) On Day 7, low/moderate oestradiol exerts negative feedback on the hypothalamus/anterior pituitary, inhibiting FSH and LH secretion",
            "(b) 7日目には低〜中等度のエストラジオールが視床下部・下垂体前葉に負のフィードバックをかけ、FSHとLH分泌を抑える",
            "(b) 第 7 天時，低至中等濃度雌二醇對下丘腦／垂體前葉施行負反饋，抑制 FSH 與 LH 分泌"),
          L("(b) On Day 13, high sustained oestradiol crosses a threshold and switches to positive feedback, stimulating the LH surge (and FSH peak)",
            "(b) 13日目には高濃度のエストラジオールが閾値を超えて正のフィードバックへ切り替わり、LHサージ（およびFSHピーク）を引き起こす",
            "(b) 第 13 天時，持續高濃度雌二醇超越閾值後切換為正反饋，刺激產生 LH 高峰（及 FSH 小峰）"),
          L("(c) Without fertilisation/hCG, the corpus luteum degenerates so progesterone (and oestradiol) levels fall sharply",
            "(c) 受精・hCG分泌がないと黄体が退縮し、プロゲステロン（とエストラジオール）濃度が急低下する",
            "(c) 若未受精及無 hCG 維持，黃體退化，令孕酮（與雌二醇）水平急劇下降"),
          L("(c) Low progesterone can no longer maintain the vascularised endometrium, causing it to break down and shed (menstruation)",
            "(c) プロゲステロンの低下により肥厚した子宮内膜を維持できなくなり、内膜が剥がれ落ちて月経が始まる",
            "(c) 孕酮不足無法再維持血管化的子宮內膜，使其崩解並脫落形成月經")
        ],
        modelAnswer: L(
          "(a) The sharp spike at Day 13–14 is LH, which immediately triggers ovulation (release of the oocyte from the mature follicle) and transforms the empty follicle into the corpus luteum. (b) On Day 7, moderate oestradiol inhibits pituitary FSH and LH release by negative feedback; by Day 13, sustained high oestradiol switches to positive feedback on the hypothalamus and pituitary, driving the LH surge. (c) Without fertilisation, the corpus luteum degenerates, causing progesterone and oestradiol to drop sharply; without progesterone support, the thickened endometrium breaks down and sheds as menstruation.",
          "(a) 13〜14日目の急上昇はLHであり、成熟卵胞からの排卵と黄体形成を引き起こす。(b) 7日目の低いエストラジオールは負のフィードバックでFSH・LHを抑えるが、13日目の高いエストラジオールは正のフィードバックへ切り替わってLHサージを起こす。(c) 受精しないと黄体が退縮してプロゲステロンとエストラジオールが急減するため、子宮内膜が維持できず剥がれて月経が始まる。",
          "(a) 第 13–14 天的急峰為 LH，它立即觸發排卵並促使破裂卵泡形成黃體。(b) 第 7 天較低的雌二醇透過負反饋抑制垂體釋放 FSH 與 LH；至第 13 天，持續高濃度的雌二醇逆轉為正反饋，刺激產生 LH 高峰。(c) 若未受精，黃體退化使孕酮與雌二醇急降，失去孕酮維持的子宮內膜崩解脫落，展開月經。"
        )
      },
      {
        id: "d3-1-q08", type: "short", ahl: false, difficulty: 2, ref: "D3.1.7", paper: "2", commandTerm: "Outline", marks: 4,
        stem: L("Outline the roles of hormones administered to a patient undergoing in vitro fertilisation (IVF).",
          "体外受精 (IVF) を受ける患者に投与されるホルモンの役割を概説しなさい。",
          "概述接受體外受精 (IVF) 治療的患者所使用激素的作用。"),
        markscheme: [
          L("GnRH agonist/antagonist is used to down-regulate / suppress the patient's natural menstrual cycle",
            "GnRH作動薬・拮抗薬で自然の月経周期（内在性FSH/LH）を抑制する",
            "使用 GnRH 激動劑／拮抗劑下調抑制患者的自然月經週期"),
          L("FSH is injected daily to stimulate superovulation (maturation of multiple ovarian follicles simultaneously)",
            "FSHを連日投与して過排卵誘発（複数の卵胞の同時成熟）を起こす",
            "每日注射 FSH 誘發超數排卵，促使多個卵泡同時成熟"),
          L("hCG (or LH mimic) is given to trigger final oocyte maturation before egg collection",
            "採卵前にhCG（またはLH様作用薬）を投与して卵母細胞の最終成熟を促す",
            "取卵前注射 hCG（或 LH 模擬物）觸發卵母細胞最終成熟"),
          L("Progesterone (with oestradiol) is administered to thicken and maintain the endometrium for embryo implantation",
            "胚移植に向けて子宮内膜を厚く維持するため、プロゲステロン（およびエストラジオール）を投与する",
            "給予孕酮（配合雌二醇）使子宮內膜增厚並維持穩固，以利胚胎著床")
        ],
        modelAnswer: L(
          "Clinicians first suppress the patient's natural menstrual cycle (down-regulation) using a GnRH drug. Daily injections of FSH then stimulate superovulation so multiple follicles mature at once, followed by an hCG/LH injection to trigger final maturation before eggs are collected and fertilised in a dish. Finally, oestradiol and progesterone are given to thicken and maintain the vascularised endometrium before transferring embryos into the uterus.",
          "まずGnRH関連薬で自然な月経周期を抑え、連日のFSH注射で過排卵誘発を起こして複数の卵胞を同時に成熟させる。採卵直前にhCG/LHで最終成熟を促して体外で受精させ、胚移植前後にはエストラジオールとプロゲステロンを投与して着床に適した子宮内膜を厚く維持する。",
          "醫生先用藥物下調抑制患者自身的月經週期，再每日注射 FSH 誘發超數排卵使多個卵泡同時成熟，並注射 hCG/LH 促卵母細胞最終成熟後取卵進行體外受精；最後給予雌二醇與孕酮使子宮內膜增厚並維持良好狀態，以迎接胚胎移植著床。"
        )
      },
      {
        id: "d3-1-q09", type: "short", ahl: false, difficulty: 3, ref: "D3.1.12", paper: "1B", commandTerm: "Deduce", marks: 4,
        stem: L("Barley seeds were cut in half: only the half containing the embryo was discarded in Treatment A, whereas the embryo-less endosperm half was incubated with or without gibberellin (GA) and the transcription inhibitor actinomycin D (illustrative data). (a) Compare Treatments 1 and 2 to state the effect of gibberellin on amylase activity. (b) Using Treatments 2 and 3, deduce how gibberellin increases amylase production in the aleurone layer.",
          "オオムギ種子を半分に切り、胚を含まない胚乳側の半片を用いて、ジベレリン (GA) と転写阻害剤アクチノマイシンDの有無によるアミラーゼ活性を比較した（説明用データ）。(a) 処理1と処理2を比較してジベレリンの効果を述べなさい。(b) 処理2と処理3から、ジベレリンが糊粉層でどのようにアミラーゼ産生を増やすか推論しなさい。",
          "大麥種子被切半後，僅取不含胚的胚乳半粒，測試加入赤黴素 (GA) 及轉錄抑制劑放線菌素 D 對澱粉酶活性的影響（示範數據）。(a) 比較處理 1 與處理 2，說明赤黴素對澱粉酶活性的影響。(b) 利用處理 2 與處理 3，推斷赤黴素如何在糊粉層增加澱粉酶產生。"),
        data: L(
          "<table><tr><th>Treatment (embryo-less barley half-seeds)</th><th>Amylase activity / µmol maltose min<sup>−1</sup></th><th>Reducing sugar (maltose/glucose) / mg g<sup>−1</sup></th></tr><tr><td>1. Water only (control)</td><td>1.2</td><td>0.4</td></tr><tr><td>2. Water + gibberellin (GA)</td><td>18.6</td><td>6.8</td></tr><tr><td>3. Water + gibberellin (GA) + transcription inhibitor</td><td>1.4</td><td>0.5</td></tr></table>",
          "<table><tr><th>処理（胚を除いたオオムギ半切種子）</th><th>アミラーゼ活性 / µmol maltose min<sup>−1</sup></th><th>還元糖（マルトース・グルコース） / mg g<sup>−1</sup></th></tr><tr><td>1. 水のみ（対照）</td><td>1.2</td><td>0.4</td></tr><tr><td>2. 水＋ジベレリン (GA)</td><td>18.6</td><td>6.8</td></tr><tr><td>3. 水＋ジベレリン (GA)＋転写阻害剤</td><td>1.4</td><td>0.5</td></tr></table>",
          "<table><tr><th>處理（無胚大麥半粒種子）</th><th>澱粉酶活性 / µmol maltose min<sup>−1</sup></th><th>還原糖（麥芽糖／葡萄糖） / mg g<sup>−1</sup></th></tr><tr><td>1. 僅水（對照組）</td><td>1.2</td><td>0.4</td></tr><tr><td>2. 水 ＋ 赤黴素 (GA)</td><td>18.6</td><td>6.8</td></tr><tr><td>3. 水 ＋ 赤黴素 (GA) ＋ 轉錄抑制劑</td><td>1.4</td><td>0.5</td></tr></table>"
        ),
        markscheme: [
          L("(a) Gibberellin causes a >15-fold increase in amylase activity (1.2 to 18.6 µmol maltose min⁻¹) and boosts reducing sugar release (0.4 to 6.8 mg g⁻¹)",
            "(a) ジベレリンはアミラーゼ活性を15倍以上（1.2から18.6へ）高め、還元糖量も大きく増加させる（0.4から6.8へ）",
            "(a) 赤黴素令澱粉酶活性大幅上升超過 15 倍（由 1.2 升至 18.6 µmol maltose min⁻¹），並增加還原糖釋放（0.4 至 6.8 mg g⁻¹）"),
          L("(b) Adding a transcription inhibitor abolishes the GA response (amylase falls from 18.6 back to 1.4 µmol maltose min⁻¹)",
            "(b) 転写阻害剤を加えるとGAによる上昇がほぼ完全に失われる（18.6から1.4へ低下）",
            "(b) 加入轉錄抑制劑幾乎完全消除赤黴素的促進作用（澱粉酶活性由 18.6 回落至 1.4 µmol maltose min⁻¹）"),
          L("(b) Therefore gibberellin acts by stimulating transcription of the amylase gene (making new mRNA for amylase synthesis) in the aleurone layer rather than merely activating pre-existing enzyme",
            "(b) したがってジベレリンは既存の酵素を活性化するだけではなく、糊粉層でアミラーゼ遺伝子の転写を促して新規に酵素を合成させる",
            "(b) 因此赤黴素並非單純活化預存酶，而是透過刺激糊粉層中澱粉酶基因的轉錄，合成新的澱粉酶"),
          L("(b) Newly synthesised amylase hydrolyses endosperm starch into reducing sugars (maltose/glucose)",
            "(b) 新たに合成されたアミラーゼが胚乳のデンプンを還元糖へ加水分解する",
            "(b) 新合成的澱粉酶把胚乳澱粉水解成還原糖（麥芽糖／葡萄糖）")
        ],
        modelAnswer: L(
          "(a) Adding gibberellin raises amylase activity more than 15-fold (from 1.2 to 18.6 µmol maltose min⁻¹) and increases reducing sugars from 0.4 to 6.8 mg g⁻¹. (b) Because a transcription inhibitor prevents almost all of this increase (1.4 µmol maltose min⁻¹), gibberellin must work by switching on transcription of the amylase gene in the aleurone layer to synthesise new amylase enzyme, rather than activating pre-existing protein. Amylase then hydrolyses starch to maltose and glucose.",
          "(a) ジベレリンを加えるとアミラーゼ活性が1.2から18.6へ15倍以上上昇し、還元糖も0.4から6.8 mg g⁻¹へ増える。(b) 転写阻害剤の併用でこの増加がほぼ失われる（1.4）ため、ジベレリンは既存の酵素を活性化するのではなく、糊粉層でアミラーゼ遺伝子の転写をオンにして新規にアミラーゼを合成させ、デンプンを分解させると推論できる。",
          "(a) 加入赤黴素使澱粉酶活性由 1.2 急升逾 15 倍至 18.6 µmol maltose min⁻¹，還原糖亦由 0.4 升至 6.8 mg g⁻¹。(b) 加入轉錄抑制劑幾乎完全阻斷該升幅（降至 1.4），顯示赤黴素並非活化已有蛋白，而是啟動糊粉層中澱粉酶基因的轉錄來新合成澱粉酶，從而把澱粉水解成麥芽糖與葡萄糖。"
        )
      },
      {
        id: "d3-1-q10", type: "mcq", ahl: false, difficulty: 1, ref: "D3.1.9", paper: "1A",
        stem: L("Why are petals, sepals, stamens and carpels described as homologous structures across different flowering plant species?",
          "異なる被子植物種の間でも、花弁・がく片・雄しべ・心皮が相同構造と呼ばれるのはなぜか。",
          "為何不同開花植物物種的花瓣、萼片、雄蕊與心皮被稱為同源結構？"),
        options: [
          L("They share a common evolutionary origin as modified leaves from an ancestral angiosperm, even when modified for wind or insect pollination.",
            "風媒や虫媒など異なる送粉様式へ適応して姿が変わっても、祖先植物の葉に由来する共通の進化的起源をもつため。",
            "儘管已分別適應風媒或蟲媒等不同傳粉方式，它們皆源自祖先被子植物葉片的共同演化起源。"),
          L("They perform identical chemical photosynthesis inside every flower.",
            "どの花でもまったく同じ光合成を行うため。",
            "因為它們在每種花中皆執行完全相同的光合作用。"),
          L("They evolved completely independently in monocots and dicots with no common ancestor.",
            "単子葉植物と双子葉植物で共通祖先なしに独立して進化したため。",
            "因為它們在單子葉與雙子葉植物中各自獨立演化，沒有共同祖先。"),
          L("They always have identical colours, sizes and pollen surface textures.",
            "色や大きさ、花粉の表面構造がすべての種で完全に同じであるため。",
            "因為它們在所有物種中皆具備完全相同的顏色、大小與花粉表面紋理。")
        ],
        answer: 0,
        explanation: L(
          "A is correct: homologous structures share a common evolutionary origin (modified leaves from ancestral angiosperms) even after diverging in form or pollination strategy. B and D are factually false, and C describes analogous (convergent) structures rather than homologous ones.",
          "Aが正解です。相同構造は形態や機能が多様化しても共通祖先（祖先植物の葉）に由来します。Cは相似（収斂進化）の説明です。",
          "A 正確：同源結構雖因功能或傳粉適應而形態各異，但擁有共同演化起源（祖先植物的變態葉）。C 描述的是同功（趨同）結構。"
        )
      },
      {
        id: "d3-1-q11", type: "order", ahl: true, difficulty: 2, ref: "D3.1.15–17", paper: "1A",
        stem: L("Put the early events of human fertilisation and early pregnancy into the correct chronological order.",
          "ヒトの受精から妊娠初期までの出来事を、正しい時間順に並べなさい。",
          "把人類受精及早孕期間的事件按正確時間先後排列。"),
        items: [
          L("Acrosome reaction releases hydrolytic enzymes to digest a path through the zona pellucida", "先体反応により加水分解酵素が放出され、透明帯を溶かして進む", "頂體反應釋放水解酶消化穿過透明帶"),
          L("First sperm membrane fuses with egg membrane, triggering the cortical reaction to harden the zona pellucida", "最初の精子が卵細胞膜と融合し、表層反応が透明帯を硬化させて多精を防ぐ", "首個精子膜與卵細胞膜融合，觸發皮層反應使透明帶變硬"),
          L("Diploid zygote undergoes mitotic cleavage to form a hollow blastocyst", "複相の接合子が卵割を繰り返し、中空の胚盤胞になる", "二倍體受精卵經有絲卵裂形成中空的囊胚"),
          L("Trophoblast of the blastocyst implants into the vascularised endometrium", "胚盤胞の栄養芽層が血管の発達した子宮内膜に着床する", "囊胚的滋養層植入血管豐富的子宮內膜"),
          L("Trophoblast secretes hCG to maintain the corpus luteum and progesterone secretion", "栄養芽層がhCGを分泌し、黄体とプロゲステロン分泌を維持する", "滋養層分泌 hCG 維持黃體與孕酮分泌")
        ],
        explanation: L(
          "Sperm must first penetrate the zona pellucida (acrosome reaction), then membrane fusion triggers the cortical reaction to prevent polyspermy. Cleavage forms the blastocyst, which implants via its trophoblast and secretes hCG to sustain the corpus luteum.",
          "先体反応 → 融合と表層反応 → 卵割による胚盤胞形成 → 着床 → 栄養芽層によるhCG分泌、の順で進みます。",
          "依序為：頂體反應 → 膜融合觸發皮層反應 → 卵裂形成囊胚 → 滋養層著床 → 分泌 hCG 維持黃體。"
        )
      },
      {
        id: "d3-1-q12", type: "mcq", ahl: true, difficulty: 3, ref: "D3.1.14", paper: "1A",
        stem: L("How does unequal cytokinesis during human oogenesis benefit the developing embryo?",
          "ヒトの卵形成における不均等な細胞質分裂は、発生する胚にどのような利点をもたらすか。",
          "人類卵子發生中的不均等胞質分裂如何有利於發育中的胚胎？"),
        options: [
          L("It concentrates nearly all cytoplasm, organelles (such as mitochondria) and nutrient reserves into one large ovum while discarding haploid nuclei in tiny polar bodies.",
            "大部分の細胞質・細胞小器官（ミトコンドリアなど）・栄養貯蔵を1つの大きな卵に集中させ、余分な単相核を小さな極体として捨てるため。",
            "把絕大部分細胞質、細胞器（如線粒體）及營養儲備集中於一枚大卵中，並把多餘單倍體核隨微小極體棄置。"),
          L("It produces four equal-sized ova per meiosis so four embryos can implant from every follicle.",
            "1回の減数分裂で4個の等しい卵を作り、1つの卵胞から4つの胚が着床できるようにするため。",
            "每次減數分裂產生四枚等大卵細胞，讓單個卵泡能形成四個胚胎著床。"),
          L("It ensures the secondary oocyte stays diploid until implantation occurs.",
            "着床が起こるまで二次卵母細胞を複相のまま保つため。",
            "確保次級卵母細胞在著床前一直維持二倍體狀態。"),
          L("It eliminates all maternal mitochondria so only paternal sperm mitochondria survive in the zygote.",
            "母由来のミトコンドリアをすべて除き、精子由来のミトコンドリアだけを残すため。",
            "消除所有母系線粒體，使受精卵僅保留來自精子的父系線粒體。")
        ],
        answer: 0,
        explanation: L(
          "A is correct: cleavage divisions in the early embryo proceed without growth before implantation, so unequal cytokinesis equips the single functional ovum with abundant cytoplasm, mitochondria, mRNA and yolk reserves while polar bodies remove redundant meiotic chromosomes. B describes spermatogenesis-like equal division, C is false (secondary oocyte is haploid), and D is reversed (mitochondria are maternally inherited).",
          "Aが正解です。着床前の卵割は細胞成長を伴わないため、不均等分裂で1つの卵に細胞質・ミトコンドリア・栄養を集中させることが重要です。Dは逆で、ミトコンドリアは母親由来です。",
          "A 正確：囊胚著床前的卵裂不伴隨細胞生長，故不均等分裂把細胞質、線粒體和養分集中給單一卵子，而極體帶走多餘染色體。D 剛好相反（線粒體為母系遺傳）。"
        )
      },
      {
        id: "d3-1-q13", type: "short", ahl: true, difficulty: 3, ref: "D3.1.18", paper: "1B", commandTerm: "Explain", marks: 5,
        stem: L("The table compares concentrations of substances in blood entering the placenta (maternal uterine artery vs foetal umbilical artery) and leaving the placenta (foetal umbilical vein) during late pregnancy (illustrative data). (a) Calculate the net gain in foetal oxygen saturation across the placenta. (b) Explain how glucose and IgG antibodies cross the placental barrier by different mechanisms. (c) Why must maternal and foetal blood remain physically separated inside the placenta?",
          "表は妊娠後期における胎盤へ入る血液（母体子宮動脈・胎児臍帯動脈）と胎盤から出る血液（胎児臍帯静脈）の成分比較である（説明用データ）。(a) 胎盤を通過した際の胎児血の酸素飽和度の純増分を計算しなさい。(b) グルコースとIgG抗体が胎盤関門を異なる機構で通過する仕組みを説明しなさい。(c) 胎盤内で母体血と胎児血が物理的に隔てられていなければならない理由を述べなさい。",
          "下表比較懷孕後期進入胎盤（母體子宮動脈及胎兒臍動脈）與離開胎盤（胎兒臍靜脈）血液的物質含量（示範數據）。(a) 計算胎兒血液流經胎盤後的氧飽和度淨增幅。(b) 解釋葡萄糖與 IgG 抗體如何以不同機制橫過胎盤屏障。(c) 為何母血與胎兒血在胎盤內必須保持物理分隔？"),
        data: L(
          "<table><tr><th>Measurement</th><th>Maternal uterine artery (entering placenta)</th><th>Foetal umbilical artery (to placenta)</th><th>Foetal umbilical vein (from placenta)</th></tr><tr><td>O<sub>2</sub> saturation / %</td><td>97</td><td>32</td><td>78</td></tr><tr><td>Glucose / mmol dm<sup>−3</sup></td><td>5.2</td><td>3.1</td><td>4.4</td></tr><tr><td>Urea / mmol dm<sup>−3</sup></td><td>4.0</td><td>5.6</td><td>4.2</td></tr><tr><td>Maternal IgG antibodies</td><td>High</td><td>Present</td><td>High</td></tr></table>",
          "<table><tr><th>測定項目</th><th>母体動脈（胎盤へ）</th><th>胎児臍帯動脈（胎盤へ）</th><th>胎児臍帯静脈（胎盤から）</th></tr><tr><td>酸素飽和度 / %</td><td>97</td><td>32</td><td>78</td></tr><tr><td>グルコース / mmol dm<sup>−3</sup></td><td>5.2</td><td>3.1</td><td>4.4</td></tr><tr><td>尿素 / mmol dm<sup>−3</sup></td><td>4.0</td><td>5.6</td><td>4.2</td></tr><tr><td>母体 IgG 抗体</td><td>高濃度</td><td>あり</td><td>高濃度</td></tr></table>",
          "<table><tr><th>測量指標</th><th>母體子宮動脈（入胎盤）</th><th>胎兒臍動脈（往胎盤）</th><th>胎兒臍靜脈（離胎盤）</th></tr><tr><td>氧飽和度 / %</td><td>97</td><td>32</td><td>78</td></tr><tr><td>葡萄糖 / mmol dm<sup>−3</sup></td><td>5.2</td><td>3.1</td><td>4.4</td></tr><tr><td>尿素 / mmol dm<sup>−3</sup></td><td>4.0</td><td>5.6</td><td>4.2</td></tr><tr><td>母體 IgG 抗體</td><td>高</td><td>存在</td><td>高</td></tr></table>"
        ),
        markscheme: [
          L("(a) 78% − 32% = +46 percentage points (increase of 46%)",
            "(a) 78% − 32% = +46 パーセントポイント（46%上昇）",
            "(a) 78% − 32% = +46 個百分點（上升 46%）"),
          L("(b) Glucose crosses down its concentration gradient (5.2 to 3.1/4.4 mmol dm⁻³) by facilitated diffusion via carrier proteins",
            "(b) グルコースは濃度勾配（5.2から3.1/4.4）に従って輸送タンパク質を介した促進拡散で通過する",
            "(b) 葡萄糖沿濃度梯度（5.2 至 3.1/4.4 mmol dm⁻³）藉載體蛋白以易化擴散穿過"),
          L("(b) IgG antibodies are large protein molecules that cannot pass through channels and cross by endocytosis / transcytosis across trophoblast cells",
            "(b) IgG抗体は大きなタンパク質であるためチャネルを通れず、エンドサイトーシス（トランスサイトーシス）によって通過する",
            "(b) IgG 抗體為大型蛋白質，無法穿過通道，須藉胞吞作用（跨細胞轉運）橫過胎盤屏障"),
          L("(c) Prevents agglutination/immune attack if mother and foetus have incompatible blood groups (e.g. ABO)",
            "(c) 母体と胎児の血液型（ABOなど）が異なる場合に、血液の凝集や免疫攻撃が起こるのを防ぐ",
            "(c) 防止母體與胎兒血型不同（如 ABO 血型不合）時發生紅血球凝集與免疫攻擊"),
          L("(c) Protects delicate foetal capillaries from high maternal blood pressure (and blocks many pathogens/large toxins)",
            "(c) 高い母体血圧から繊細な胎児毛細血管を守り、多くの病原体の侵入を防ぐ",
            "(c) 保護脆弱的胎兒微血管免受較高母體血壓破壞（並阻擋許多病原體進入）")
        ],
        modelAnswer: L(
          "(a) Foetal O₂ saturation increases from 32% in the umbilical artery to 78% in the umbilical vein, a net gain of 46 percentage points. (b) Glucose moves down its concentration gradient from maternal blood (5.2 mmol dm⁻³) into foetal blood (3.1 → 4.4 mmol dm⁻³) by facilitated diffusion using membrane transporters, whereas large IgG protein antibodies are transported across the barrier by endocytosis (transcytosis) to provide passive immunity. (c) Keeping maternal and foetal blood separate prevents red-blood-cell agglutination if blood groups differ and protects delicate foetal capillaries from higher maternal blood pressure.",
          "(a) 胎児の酸素飽和度は臍帯動脈の32%から臍帯静脈の78%へ、46パーセントポイント増加した。(b) グルコースは母体側（5.2）から胎児側（3.1→4.4）への濃度勾配に従って膜輸送体による促進拡散で移動するが、大きなタンパク質であるIgG抗体はエンドサイトーシスによって胎盤関門を越え胎児に受動免疫を与える。(c) 両血液を分離することで、血液型が異なる場合の凝集や免疫反応を防ぎ、高い母体血圧から胎児の毛細血管を保護している。",
          "(a) 胎兒氧飽和度由臍動脈的 32% 升至臍靜脈的 78%，淨增 46 個百分點。(b) 葡萄糖沿母體（5.2 mmol dm⁻³）往胎兒（3.1 → 4.4 mmol dm⁻³）的濃度梯度透過載體蛋白進行易化擴散；而大型 IgG 抗體蛋白則透過胞吞作用越過屏障，提供被動免疫。(c) 分隔母血與胎血可避免血型不合引起的紅血球凝集，並保護脆弱的胎兒微血管免受較高母體血壓損傷。"
        )
      },
      {
        id: "d3-1-q14", type: "multi", ahl: true, difficulty: 2, ref: "D3.1.17, D3.1.19", paper: "1A",
        stem: L("Which statements accurately describe hormonal control during pregnancy and childbirth? Select all that apply.",
          "妊娠および分娩におけるホルモン制御を正しく述べているものはどれか。すべて選びなさい。",
          "下列哪些陳述準確描述懷孕與分娩期間的激素調控？選出所有適用者。"),
        options: [
          L("hCG from the embryo/trophoblast maintains the corpus luteum in early pregnancy so progesterone secretion continues.",
            "胚（栄養芽層）由来のhCGは妊娠初期に黄体を維持し、プロゲステロン分泌を継続させる。",
            "胚胎／滋養層分泌的 hCG 在懷孕初期維持黃體，使孕酮分泌得以延續。"),
          L("High progesterone during pregnancy maintains the endometrium and inhibits uterine myometrial contractions.",
            "妊娠中の高いプロゲステロンは子宮内膜を維持し、子宮筋の収縮を抑制する。",
            "孕期高濃度的孕酮維持子宮內膜並抑制子宮平滑肌收縮。"),
          L("During labour, cervical stretch triggers oxytocin release from the posterior pituitary in a positive feedback loop.",
            "分娩時には子宮頸部の伸展が脳下垂体後葉からのオキシトシン分泌を正のフィードバックで増幅する。",
            "分娩時子宮頸受牽張，透過正反饋迴路刺激垂體後葉釋放更多催產素。"),
          L("Oxytocin inhibits uterine contractions so the baby stays inside until progesterone rises sharply at birth.",
            "オキシトシンは子宮収縮を抑制し、出産時のプロゲステロン急増まで胎児を子宮内にとどめる。",
            "催產素抑制子宮收縮，直至分娩時孕酮急升才讓胎兒娩出。")
        ],
        answer: [0, 1, 2],
        explanation: L(
          "A, B and C are correct. Option D is false: oxytocin STIMULATES forceful uterine contractions, and progesterone falls rather than rises near labour.",
          "A・B・Cが正解です。Dは誤りで、オキシトシンは子宮収縮を促進し、出産前にはプロゲステロンは低下します。",
          "A、B 和 C 正確。D 錯誤：催產素刺激（而非抑制）子宮收縮，且臨近分娩時孕酮相對下降。"
        )
      },
      {
        id: "d3-1-q15", type: "short", ahl: true, difficulty: 3, ref: "D3.1.20", paper: "2", commandTerm: "Evaluate", marks: 4,
        stem: L("Early observational cohort studies reported that postmenopausal women taking hormone replacement therapy (HRT) had ~40% lower rates of coronary heart disease (CHD). Later, the Women's Health Initiative randomised controlled trial (RCT) found no CHD protection and a small increase in CHD and stroke risk. Evaluate why the two study designs led to opposite conclusions.",
          "初期の観察コホート研究ではHRT服用女性で冠動脈性心疾患 (CHD) が約40%低いと報告されたが、後のWHI無作為化比較試験 (RCT) では予防効果はなくCHDと脳卒中リスクがわずかに上昇すると判明した。2つの研究デザインで逆の結論に至った理由を評価しなさい。",
          "早期觀察性隊列研究報告服用 HRT 的更年期女性冠心病 (CHD) 發病率低約 40%，但後來的婦女健康倡議隨機對照試驗 (RCT) 卻發現 HRT 並無保護作用，且 CHD 與中風風險略升。評估為何兩種研究設計得出相反結論。"),
        markscheme: [
          L("Observational studies did not randomly assign participants, so results were distorted by confounding variables / healthy-user bias (women choosing HRT were healthier/wealthier/more active)",
            "観察研究は無作為割り付けを行わないため、交絡因子／健康利用者バイアス（HRTを選ぶ人は元々健康意識・所得が高い傾向）により結果が歪んだ",
            "觀察研究未隨機分配受試者，受混淆變量／健康使用者偏差影響（選擇 HRT 者往往本身較健康、社經地位較高及更重視保健）"),
          L("Correlation in observational cohorts does not prove causation by HRT",
            "観察研究の相関関係はHRTによる因果関係を証明しない",
            "觀察隊列中的相關性並不能證明 HRT 具因果保護作用"),
          L("The WHI RCT used random allocation (and placebo/blinding) to balance lifestyle, diet and socioeconomic factors across groups",
            "WHI RCTは無作為化（およびプラセボ・盲検化）により生活習慣や社会経済的因子を両群で均等化した",
            "WHI 隨機對照試驗透過隨機分組及安慰劑／盲測，平衡兩組的生活習慣、飲食與社經背景"),
          L("RCT evidence is stronger for causal inference, showing HRT does not protect against CHD and slightly increases cardiovascular risk",
            "因果関係の推論ではRCTの方が信頼性が高く、HRTはCHDを防がずリスクをやや高めることが示された",
            "RCT 在因果推論上證據力更強，證實 HRT 不能預防冠心病反而略增心血管風險")
        ],
        modelAnswer: L(
          "In observational cohort studies, women chose whether to take HRT, introducing healthy-user confounding bias: HRT users tended to have higher income, healthier diets, lower smoking rates and better medical care, producing a misleading correlation with lower CHD. The Women's Health Initiative RCT randomly allocated women to HRT or placebo, balancing both known and unknown confounders across groups. Because randomisation isolates the causal effect of the drug, the RCT reliably showed HRT does not protect against CHD and slightly raises cardiovascular risk.",
          "観察コホート研究では服用者が自らHRTを選んでいたため、健康利用者バイアス（交絡因子）が生じ、元々健康で医療アクセスや生活習慣のよい層にHRT服用者が偏ったことで見かけの相関が生まれた。一方WHIの無作為化比較試験ではHRT群とプラセボ群へ無作為に割り付けたため交絡因子が均等化され、HRTにCHD予防効果はなくむしろわずかにリスクを高めるという信頼できる因果的結論が得られた。",
          "在觀察性隊列研究中，受試者自行選擇是否服用 HRT，引入了健康使用者混淆偏差——使用者通常社經地位較高、生活習慣較健康且就醫較頻密，形成患病率較低的表面相關。婦女健康倡議 RCT 透過隨機分組與安慰劑對照，把已知與未知混淆因素均等分配到兩組，從而可靠地證明 HRT 並無預防冠心病作用，反而略微增加心血管風險。"
        )
      },
      {
        id: "d3-1-q16", type: "mcq", ahl: true, difficulty: 2, ref: "D3.1.17", paper: "1A",
        stem: L("In a lateral-flow pregnancy test strip, what is the exact role of the immobilised monoclonal antibodies at the test line?",
          "妊娠検査薬の判定ラインに固定化されたモノクローナル抗体の正確な役割はどれか。",
          "在橫向流動驗孕試紙中，固定於測試線上的單克隆抗體的確切作用是甚麼？"),
        options: [
          L("They bind hCG–dye-antibody complexes moving past the test line, immobilising them to create a visible coloured band.",
            "通過するhCG–色素標識抗体複合体に結合して固定化し、目に見える色の帯を作る。",
            "與流經測試線的 hCG–染標抗體複合物結合並將其固定，形成肉眼可見的有色條紋。"),
          L("They stimulate the corpus luteum to secrete extra progesterone into urine.",
            "黄体を刺激して尿中に余分なプロゲステロンを分泌させる。",
            "刺激黃體向尿液分泌更多孕酮。"),
          L("They bind unbound dye-labelled antibodies even when no hCG is present in the urine.",
            "尿中にhCGが含まれていないときでも、未結合の色素標識抗体に直接結合する。",
            "即使尿液不含 hCG，亦會直接結合游離的染標抗體。"),
          L("They hydrolyse hCG molecules into amino acids so the control line can turn colour.",
            "対照ラインを発色させるためにhCG分子をアミノ酸へ加水分解する。",
            "把 hCG 分子水解為氨基酸，使對照線顯色。")
        ],
        answer: 0,
        explanation: L(
          "A is correct: urine carries hCG past free dye-labelled anti-hCG antibodies first; the test line has immobilised anti-hCG antibodies that bind another region of hCG, trapping the complex to show a positive line. C describes the control line (which captures excess free antibody), not the test line.",
          "Aが正解です。尿中のhCGはまず遊離の色素付き抗hCG抗体と結合し、判定ライン上の固定化抗hCG抗体がこの複合体を捕捉して発色させます。Cは対照ラインの働きです。",
          "A 正確：尿液中的 hCG 先與游離染標抗體結合，測試線上的固定化抗 hCG 抗體再捕捉此複合物而顯色。C 描述的是對照線而非測試線。"
        )
      }
    ]
  });
})();
