/* Widget: immune-response — IB Biology C3.2 Defence against disease (SL & HL, no AHL content).
   Tab 0 (C3.2.7–C3.2.10): Clonal selection, memory response & ABO compatibility
     - Mode A: Adaptive clonal selection 5-stage step-through + Primary vs Secondary antibody concentration curve
     - Mode B: ABO blood transfusion compatibility checker (donor erythrocyte antigens vs recipient plasma antibodies)
   Tab 1 (C3.2.16–C3.2.17): Vaccination & herd immunity simulator
     - 10x10 population grid (100 individuals) with SIR wave simulation, R0 presets (2.5 vs 5), vaccinated % slider
   ctx.options: { tab: 0 | 1, mode: "clonal" | "abo" }
*/
(function () {
  "use strict";

  var L = function (en, ja, zh, ko) { return { en: en, ja: ja, zh: zh, ko: ko || en }; };
  var STYLE_ID = "w-immune-response-css";

  var CSS = [
    ".w-immune-response{color:var(--ink)}",
    ".w-immune-response *{box-sizing:border-box}",
    ".w-immune-response [hidden]{display:none!important}",
    ".w-immune-response .wl-stage{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:.35rem}",
    ".w-immune-response .wl-stage svg{display:block;width:100%;height:auto;max-height:var(--stage-max);margin:0 auto}",
    ".w-immune-response .wl-stage svg text{fill:var(--ink);font-size:12.5px}",
    ".w-immune-response .ir-row{display:flex;flex-wrap:wrap;gap:.35rem;align-items:center}",
    ".w-immune-response .ir-seg{display:grid;grid-template-columns:1fr 1fr;gap:.3rem}",
    ".w-immune-response .ir-stages{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:.3rem}",
    ".w-immune-response .ir-blood-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.35rem}",
    ".w-immune-response .ir-btn{font:inherit;font-size:.86rem;font-weight:700;min-height:40px;padding:.35rem .65rem;border-radius:var(--radius);border:1.5px solid var(--line-strong);background:var(--surface);color:var(--ink);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:.3rem;line-height:1.2}",
    ".w-immune-response .ir-btn:hover:not(:disabled){background:var(--surface-2);border-color:var(--ink)}",
    ".w-immune-response .ir-btn[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}",
    ".w-immune-response .ir-btn:disabled{opacity:.42;cursor:not-allowed}",
    ".w-immune-response .ir-btn--prim{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}",
    ".w-immune-response .ir-btn--prim:hover:not(:disabled){background:var(--accent-ink);border-color:var(--accent-ink);color:var(--on-accent)}",
    ".w-immune-response .ir-btn:focus-visible,.w-immune-response input:focus-visible,.w-immune-response .wl-tabs button:focus-visible{outline:3px solid var(--accent);outline-offset:2px}",
    ".w-immune-response .ir-sim-btns{display:flex;flex-wrap:wrap;gap:.35rem}",
    ".w-immune-response .ir-sim-btns .ir-btn{flex:1 1 auto;min-width:4.4rem}",
    ".w-immune-response .ir-lbl{display:flex;justify-content:space-between;align-items:baseline;gap:.4rem;font-size:.86rem;font-weight:700}",
    ".w-immune-response .ir-lbl span:last-child{font-variant-numeric:tabular-nums;color:var(--accent-ink)}",
    ".w-immune-response input[type=range]{width:100%;min-height:40px;accent-color:var(--accent);margin:0;cursor:pointer}",
    ".w-immune-response .ir-card{background:var(--surface-2);border-left:4px solid var(--accent);border-radius:var(--radius);padding:.5rem .7rem;font-size:.9rem;line-height:1.45}",
    ".w-immune-response .ir-card.ok{background:var(--good-soft);border-left-color:var(--good)}",
    ".w-immune-response .ir-card.bad{background:var(--bad-soft);border-left-color:var(--bad)}",
    ".w-immune-response .ir-card.warn{background:var(--warn-soft);border-left-color:var(--warn)}",
    ".w-immune-response .ir-card strong.ir-verdict{display:block;margin-bottom:.15rem}",
    ".w-immune-response .ir-card.ok strong.ir-verdict{color:var(--good)}",
    ".w-immune-response .ir-card.bad strong.ir-verdict{color:var(--bad)}",
    ".w-immune-response .ir-card.warn strong.ir-verdict{color:var(--warn)}",
    ".w-immune-response .ir-stats{display:grid;grid-template-columns:1fr 1fr;gap:.35rem}",
    ".w-immune-response .ir-stat{background:var(--surface);border:1.5px solid var(--line-strong);border-radius:var(--radius);padding:.32rem .5rem;font-size:.8rem;line-height:1.25}",
    ".w-immune-response .ir-stat span{display:block;color:var(--ink-2)}",
    ".w-immune-response .ir-stat b{display:block;font-size:.98rem;font-variant-numeric:tabular-nums;margin-top:.1rem}",
    ".w-immune-response .ir-stat.bad{border-color:var(--bad);background:var(--bad-soft)}",
    ".w-immune-response .ir-stat.bad b{color:var(--bad)}",
    ".w-immune-response .ir-stat.good{border-color:var(--good);background:var(--good-soft)}",
    ".w-immune-response .ir-stat.good b{color:var(--good)}",
    ".w-immune-response .ir-stat.themec{border-color:var(--theme-c);background:var(--theme-c-soft)}",
    ".w-immune-response .ir-stat.themec b{color:var(--theme-c)}",
    ".w-immune-response .ir-stat.acc{border-color:var(--accent);background:var(--accent-soft)}",
    ".w-immune-response .ir-stat.acc b{color:var(--accent-ink)}",
    ".w-immune-response .ir-hit-pill{display:flex;justify-content:space-between;align-items:center;gap:.4rem;padding:.35rem .6rem;border-radius:var(--radius);border:1.5px solid var(--line-strong);background:var(--surface);font-size:.83rem;font-weight:700;font-variant-numeric:tabular-nums}",
    ".w-immune-response .ir-hit-pill.ok{border-color:var(--good);background:var(--good-soft);color:var(--good)}",
    ".w-immune-response .ir-hit-pill.bad{border-color:var(--bad);background:var(--bad-soft);color:var(--bad)}",
    ".w-immune-response .ir-hit-pill.warn{border-color:var(--warn);background:var(--warn-soft);color:var(--warn)}",
    ".w-immune-response .ir-group-lbl{font-size:.82rem;font-weight:700;color:var(--ink-2);margin-bottom:.15rem}",
    ".w-immune-response .ir-ref{font-size:.78rem;color:var(--muted);margin:0}",
    ".w-immune-response .ir-tbl{width:100%;border-collapse:collapse;font-size:.8rem;margin:.35rem 0}",
    ".w-immune-response .ir-tbl th,.w-immune-response .ir-tbl td{border:1px solid var(--line-strong);padding:.22rem .3rem;text-align:center}",
    ".w-immune-response .ir-tbl th{background:var(--surface-2);font-weight:700}",
    ".w-immune-response .ir-tbl .ok{background:var(--good-soft);color:var(--good);font-weight:700}",
    ".w-immune-response .ir-tbl .no{background:var(--bad-soft);color:var(--bad)}",
    ".w-immune-response .ir-sw-round{border-radius:50%!important}",
    ".w-immune-response .ir-pulse{transform-box:fill-box;transform-origin:center;animation:irPulse 1.2s ease-in-out infinite}",
    "@keyframes irPulse{0%,100%{transform:scale(1);opacity:.95}50%{transform:scale(1.12);opacity:.65}}",
    "@media(prefers-reduced-motion:reduce){.w-immune-response *{animation:none!important;transition:none!important}.w-immune-response .ir-pulse{animation:none!important}}"
  ].join("\n");

  function ensureCss() {
    if (typeof document === "undefined") return;
    if (!document.getElementById(STYLE_ID)) {
      var st = document.createElement("style");
      st.id = STYLE_ID;
      st.textContent = CSS;
      if (document.head) document.head.appendChild(st);
    }
  }

  function reducedMotion() {
    try {
      return !!(typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch (e) {
      return false;
    }
  }

  function clamp(x, lo, hi) { return x < lo ? lo : (x > hi ? hi : x); }
  function f1(x) { return Math.round(x * 10) / 10; }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c];
    });
  }

  /* ========================== Localised copy ========================== */
  var T = {
    tab0: L("Clonal immunity & ABO", "免疫記憶とABO血液型", "免疫記憶與 ABO 血型", "면역 기억과 ABO 혈액형"),
    tab1: L("Vaccination & herd immunity", "予防接種と集団免疫", "疫苗接種與群體免疫", "예방 접종과 집단 면역"),
    tabsAria: L("Immune defence sections", "免疫防御のセクション", "免疫防禦部分", "면역 방어 섹션"),
    modeClonal: L("Clonal selection & memory", "クローン選択と免疫記憶", "克隆選擇與免疫記憶", "클론 선택과 면역 기억"),
    modeAbo: L("ABO blood checker", "ABO血液型チェック", "ABO 血型配對檢查", "ABO 혈액형 검사"),
    modesAria: L("Tab 1 modes", "表示モード", "顯示模式", "보기 모드"),

    prev: L("Back", "戻る", "上一步", "이전"),
    next: L("Next", "次へ", "下一步", "다음"),
    play: L("Play", "再生", "播放", "재생"),
    pause: L("Pause", "一時停止", "暫停", "일시 정지"),
    stepBtn: L("Step", "1ステップ", "逐步", "단계"),
    reset: L("Reset", "リセット", "重設", "초기화"),
    introduce: L("Introduce pathogen", "病原体を導入", "引入病原體", "병원체 유입"),

    examLbl: L("What to remember for the exam", "試験でおぼえること", "考試要記住", "시험을 위해 기억할 것"),
    moreLbl: L("More detail", "くわしく", "更多資料", "자세히 보기"),

    /* --- Tab 0 Mode A: Clonal selection & memory --- */
    clonalAria: L("Diagram of adaptive clonal selection and blood antibody concentration graph", "獲得免疫のクローン選択と血中抗体濃度グラフ", "適應性免疫克隆選擇圖示與血液抗體濃度曲線", "적응 면역 클론 선택 모식도와 혈중 항체 농도 그래프"),
    stageWord: L("Stage {i} / 5", "段階 {i} / 5", "階段 {i} / 5", "단계 {i} / 5"),
    stages: [
      {
        short: L("1. Phagocyte & antigen", "1. 食細胞と抗原提示", "1. 吞噬細胞呈現抗原", "1. 식세포와 항원 제시"),
        info: L("<strong>1. Antigen presentation:</strong> A <strong>phagocyte</strong> engulfs the pathogen by endocytosis, digests it with lysosome enzymes, and displays its non-self surface <strong>antigen</strong>.", "<strong>1. 抗原提示：</strong><strong>食細胞 (phagocyte)</strong> が病原体を食作用で取り込み、リソソーム酵素で消化して、非自己の<strong>抗原 (antigen)</strong> を細胞表面に提示します。", "<strong>1. 抗原呈現：</strong><strong>吞噬細胞 (phagocyte)</strong> 藉內吞作用吞噬病原體，用溶酶體酶消化後，在細胞表面呈現其非自體<strong>抗原 (antigen)</strong>。", "<strong>1. 항원 제시:</strong> <strong>식세포(phagocyte)</strong>가 세포 내 섭취로 병원체를 삼킨 뒤 리소좀 효소로 분해하고, 비자기 표면 <strong>항원(antigen)</strong>을 표면에 제시한다.")
      },
      {
        short: L("2. Helper T activates", "2. ヘルパーT細胞活性化", "2. 輔助 T 淋巴細胞活化", "2. 보조 T 림프구 활성화"),
        info: L("<strong>2. Helper T-lymphocyte selection:</strong> Only the matching <strong>helper T-lymphocyte</strong> with a complementary receptor binds the displayed antigen and becomes activated.", "<strong>2. ヘルパーT細胞の選択：</strong>提示された抗原に相補的な受容体をもつ<strong>ヘルパーT細胞 (helper T-lymphocyte)</strong> だけが結合して活性化します。", "<strong>2. 輔助 T 淋巴細胞選擇：</strong>只有具備互補受體、能配對該抗原的<strong>輔助 T 淋巴細胞 (helper T-lymphocyte)</strong> 會結合並被活化。", "<strong>2. 보조 T 림프구 선택:</strong> 제시된 항원에 상보적인 수용체를 가진 일치하는 <strong>보조 T 림프구(helper T-lymphocyte)</strong>만 결합하여 활성화된다.")
      },
      {
        short: L("3. B-lymphocyte activated", "3. B細胞活性化", "3. 活化 B 淋巴細胞", "3. B 림프구 활성화"),
        info: L("<strong>3. B-lymphocyte activation:</strong> The activated helper T-lymphocyte binds and sends chemical signals to activate the matching <strong>B-lymphocyte</strong> holding the same antigen.", "<strong>3. B細胞の活性化：</strong>活性化したヘルパーT細胞が、同じ抗原に結合した<strong>B細胞 (B-lymphocyte)</strong> と結合し、信号を送って活性化させます。", "<strong>3. B 淋巴細胞活化：</strong>活化的輔助 T 淋巴細胞結合並釋放訊號，活化已結合同一抗原的配對 <strong>B 淋巴細胞 (B-lymphocyte)</strong>。", "<strong>3. B 림프구 활성화:</strong> 활성화된 보조 T 림프구가 같은 항원을 결합한 일치하는 <strong>B 림프구(B-lymphocyte)</strong>에 결합하고 신호를 보내 활성화한다.")
      },
      {
        short: L("4. Clonal multiplication", "4. クローン増殖・形質細胞", "4. 克隆增殖：漿細胞與記憶細胞", "4. 클론 증식: 형질·기억 세포"),
        info: L("<strong>4. Clonal multiplication (primary response):</strong> The B-cell divides by mitosis into antibody-secreting <strong>plasma cells</strong> (producing specific <strong>antibodies</strong>) and long-lived <strong>memory cells</strong>.", "<strong>4. クローン増殖（一次応答）：</strong>B細胞が体細胞分裂で増殖し、特異的な<strong>抗体 (antibody)</strong> を分泌する<strong>形質細胞 (plasma cell)</strong> と長寿命の<strong>記憶細胞 (memory cell)</strong> になります。", "<strong>4. 克隆增殖（初次反應）：</strong>B 細胞進行有絲分裂，產生大量分泌特異性<strong>抗體 (antibody)</strong> 的<strong>漿細胞 (plasma cell)</strong> 及長壽命的<strong>記憶細胞 (memory cell)</strong>。", "<strong>4. 클론 증식(1차 반응):</strong> B 림프구가 체세포 분열로 증식하여 특이적 <strong>항체(antibody)</strong>를 분비하는 <strong>형질 세포(plasma cell)</strong>와 오래 사는 <strong>기억 세포(memory cell)</strong> 클론을 만든다.")
      },
      {
        short: L("5. Secondary memory surge", "5. 二次応答の急速な抗体増加", "5. 二次反應與記憶細胞爆發", "5. 2차 노출과 기억 세포 급증"),
        info: L("<strong>5. Secondary response:</strong> On re-exposure to the same antigen, retained <strong>memory cells</strong> respond immediately — producing a much shorter lag and far larger <strong>antibody</strong> peak.", "<strong>5. 二次応答：</strong>同じ抗原に再び出会うと、残っていた<strong>記憶細胞 (memory cell)</strong> が即座に増殖し、潜伏期が短く、はるかに大量の<strong>抗体</strong>を素早く作ります。", "<strong>5. 二次反應：</strong>再次接觸同一抗原時，保留的<strong>記憶細胞 (memory cell)</strong> 立即反應，令潛伏期大減，並迅速產生高出許多的<strong>抗體</strong>高峰。", "<strong>5. 2차 반응:</strong> 같은 항원에 다시 노출되면 남아 있던 <strong>기억 세포(memory cell)</strong>가 즉시 반응하여 잠복기가 훨씬 짧고 훨씬 큰 <strong>항체</strong> 급증을 일으킨다.")
      }
    ],
    svgPathogen: L("Pathogen", "病原体", "病原體", "병원체"),
    svgAntigen: L("Antigen", "抗原", "抗原", "항원"),
    svgPhagocyte: L("Phagocyte", "食細胞", "吞噬細胞", "식세포"),
    svgNonMatch: L("Non-matching", "不一致", "不配對", "불일치"),
    svgHelperT: L("Helper T", "ヘルパーT", "輔助 T 細胞", "보조 T"),
    svgBcell: L("B-cell", "B細胞", "B 細胞", "B 세포"),
    svgPlasma: L("Plasma cells", "形質細胞", "漿細胞", "형질 세포"),
    svgMemory: L("Memory cells", "記憶細胞", "記憶細胞", "기억 세포"),
    svgAntibodies: L("Antibodies", "抗体", "抗體", "항체"),
    svgActivate: L("activates", "活性化", "活化", "활성화"),
    svgMitosis: L("clonal mitosis", "クローン分裂", "克隆有絲分裂", "클론 분열"),
    svgGraphTitle: L("Blood antibody concentration", "血中抗体濃度", "血液抗體濃度", "혈중 항체 농도"),
    svgDays: L("Days", "日数", "天數", "일수"),
    svgExp1: L("1st exposure", "初回曝露", "初次接觸", "1차 노출"),
    svgExp2: L("2nd exposure", "2回目曝露", "二次接觸", "2차 노출"),
    svgPrimary: L("Primary response", "一次応答", "初次反應", "1차 반응"),
    svgSecondary: L("Secondary response", "二次応答", "二次反應", "2차 반응"),
    svgLag: L("lag", "潜伏期", "潛伏期", "잠복기"),
    examClonal: L("Primary response has a slower lag and lower antibody peak. Retained memory cells drive a faster, much larger secondary response upon re-exposure (C3.2.8–C3.2.10).", "一次応答は潜伏期が長くピークが低い。記憶細胞が保持されることで、再感染時の二次応答では潜伏期が短く、はるかに多くの抗体が作られる (C3.2.8–C3.2.10)。", "初次反應的潛伏期較長而抗體高峰較低；保留的記憶細胞使再次接觸時的二次反應更快、抗體產量遠高得多 (C3.2.8–C3.2.10)。", "1차 반응은 잠복기가 길고 항체 정점이 낮다. 보존된 기억 세포가 재노출 시 훨씬 빠르고 큰 2차 반응을 일으킨다 (C3.2.8–C3.2.10)."),
    moreClonal: L("Only lymphocytes whose membrane receptors fit the specific antigen are selected and divide by mitosis (clonal selection). Plasma cells contain extensive rough endoplasmic reticulum and Golgi apparatus to synthesise and secrete protein antibodies. Memory cells persist long term, providing active immunity without symptoms on second infection. (Syllabus C3.2.7–C3.2.10)", "その抗原に合う受容体をもつリンパ球だけが選ばれて有糸分裂で増えます（クローン選択）。形質細胞はタンパク質である抗体を大量に合成・分泌するため、粗面小胞体とゴルジ体が発達しています。記憶細胞が長期に残ることで、再感染時に発症を防ぐ獲得免疫が成り立ちます。(シラバス C3.2.7–C3.2.10)", "只有細胞膜受體與特定抗原互補的淋巴細胞會被選中並經有絲分裂增殖（克隆選擇）。漿細胞擁有發達的粗面內質網和高爾基體，以大量合成並分泌蛋白質抗體。記憶細胞長期存留，在二次感染時迅速清滅病原體。(課程大綱 C3.2.7–C3.2.10)", "특정 항원에 맞는 막 수용체를 가진 림프구만 선택되어 체세포 분열로 증식한다(클론 선택). 형질 세포는 단백질 항체를 대량으로 합성·분비하기 위해 거친면 소포체와 골지체가 잘 발달해 있다. 기억 세포가 오래 남아 2차 감염 시 증상 없이 방어한다. (교육과정 C3.2.7–C3.2.10)"),

    /* --- Tab 0 Mode B: ABO Compatibility --- */
    aboAria: L("ABO blood group erythrocyte surface antigens and recipient plasma antibody compatibility diagram", "ABO式血液型の赤血球表面抗原と血漿抗体による適合性図", "ABO 血型紅血球表面抗原與受血者血漿抗體相容性圖示", "ABO식 혈액형 적혈구 표면 항원과 수혈자 혈장 항체 적합성 모식도"),
    donorLbl: L("Donor (erythrocyte antigens)", "供血者（赤血球の抗原）", "捐血者（紅血球抗原）", "공혈자 (적혈구 표면 항원)"),
    recipLbl: L("Recipient (plasma antibodies)", "受血者（血漿の抗体）", "受血者（血漿抗體）", "수혈자 (혈장 항체)"),
    svgDonor: L("Donor RBCs", "供血者 赤血球", "捐血者紅血球", "공혈자 적혈구"),
    svgRecip: L("Recipient blood", "受血者 血液", "受血者血液", "수혈자 혈액"),
    svgType: L("Type", "型", "型", "형"),
    svgNoAg: L("No A/B antigens", "A/B抗原なし", "無 A/B 抗原", "A/B 항원 없음"),
    svgNoAb: L("No anti-A / anti-B", "抗A・抗Bなし", "無抗 A / 抗 B", "항A·항B 없음"),
    svgAntiA: L("anti-A", "抗A", "抗 A", "항A"),
    svgAntiB: L("anti-B", "抗B", "抗 B", "항B"),
    svgAgA: L("A antigen", "A抗原", "A 抗原", "A 항원"),
    svgAgB: L("B antigen", "B抗原", "B 抗原", "B 항원"),
    svgPlasmaAb: L("Plasma antibody", "血漿抗体", "血漿抗體", "혈장 항체"),
    svgSafeFlow: L("Compatible — no clumping", "適合 — 凝集なし", "相容 — 不凝集", "적합 — 응집 없음"),
    svgClump: L("Incompatible — agglutination & haemolysis!", "不適合 — 凝集と溶血！", "不相容 — 凝集與溶血！", "부적합 — 응집 및 용혈!"),
    verdictOk: L("Compatible (no clumping)", "適合（凝集なし）", "相容（不會凝集）", "적합 (응집 없음)"),
    verdictBad: L("Incompatible (agglutination & haemolysis!)", "不適合（凝集と溶血！）", "不相容（引起凝集與溶血！）", "부적합 (응집 및 용혈 발생!)"),
    reasonOkO: L("Donor type O erythrocytes have neither A nor B surface glycoprotein antigens, so recipient {abList} cannot bind or clump them.", "供血者O型の赤血球は表面にA・B糖タンパク質抗原をもたないため、受血者の{abList}が結合せず凝集しません。", "捐血者 O 型紅血球表面沒有 A 或 B 糖蛋白抗原，因此受血者的{abList}無法結合，不會發生凝集。", "공혈자 O형 적혈구는 표면에 A·B 당단백질 항원이 없으므로 수혈자의 {abList}와 결합하지 않아 응집이 일어나지 않는다."),
    reasonOkAB: L("Recipient type AB plasma contains neither anti-A nor anti-B antibodies, so donor type {d} erythrocytes flow freely without agglutination.", "受血者AB型の血漿には抗A抗体も抗B抗体もないため、供血者{d}型の赤血球は凝集せず安全に流れます。", "受血者 AB 型血漿既無抗 A 抗體也無抗 B 抗體，因此捐血者 {d} 型紅血球能自由流動而不凝集。", "수혈자 AB형 혈장에는 항A 항체와 항B 항체가 모두 없으므로 공혈자 {d}형 적혈구가 응집 없이 안전하게 흐른다."),
    reasonOkMatch: L("Recipient type {r} plasma only carries {abList}, which does not recognise donor type {d} antigens — no agglutination occurs.", "受血者{r}型の血漿にあるのは{abList}だけで、供血者{d}型の抗原とは結合しないため凝集しません。", "受血者 {r} 型血漿只含{abList}，不識別捐血者 {d} 型的抗原，因此不會引起凝集。", "수혈자 {r}형 혈장에는 {abList}만 있어 공혈자 {d}형 항원과 결합하지 않으므로 응집이 일어나지 않는다."),
    reasonBad: L("Donor type {d} erythrocytes carry {agList}. Recipient type {r} plasma contains {badAb}, which binds those antigens and causes red blood cell <strong>agglutination</strong> (clumping) and <strong>haemolysis</strong>!", "供血者{d}型の赤血球は{agList}をもちます。受血者{r}型の血漿にある{badAb}が結合すると、赤血球の<strong>凝集 (agglutination)</strong> と<strong>溶血 (haemolysis)</strong> が起こります！", "捐血者 {d} 型紅血球表面帶有{agList}，而受血者 {r} 型血漿含有{badAb}，會與之結合導致紅血球<strong>凝集 (agglutination)</strong> 及<strong>溶血 (haemolysis)</strong>！", "공혈자 {d}형 적혈구는 {agList}을(를) 지니며, 수혈자 {r}형 혈장 속 {badAb}이(가) 이에 결합하여 적혈구 <strong>응집(agglutination)</strong>과 <strong>용혈(haemolysis)</strong>을 일으킨다!"),
    abNone: L("no anti-A/anti-B antibodies", "抗A・抗B抗体なし", "沒有抗 A / 抗 B 抗體", "항A·항B 항체 없음"),
    abAntiA: L("anti-A antibodies", "抗A抗体", "抗 A 抗體", "항A 항체"),
    abAntiB: L("anti-B antibodies", "抗B抗体", "抗 B 抗體", "항B 항체"),
    abBoth: L("anti-A and anti-B antibodies", "抗A抗体と抗B抗体", "抗 A 和抗 B 抗體", "항A 및 항B 항체"),
    agAOnly: L("A glycoprotein antigens", "A糖タンパク質抗原", "A 糖蛋白抗原", "A 당단백질 항원"),
    agBOnly: L("B glycoprotein antigens", "B糖タンパク質抗原", "B 糖蛋白抗原", "B 당단백질 항원"),
    agBoth: L("both A and B glycoprotein antigens", "A・B両方の糖タンパク質抗原", "A 與 B 兩種糖蛋白抗原", "A와 B 당단백질 항원 모두"),
    examAbo: L("Check donor erythrocyte glycoprotein antigens against recipient plasma antibodies. Type O is the universal RBC donor (no A/B antigens); Type AB is the universal RBC recipient (no anti-A/anti-B). (C3.2.7)", "供血者の赤血球抗原と受血者の血漿抗体を照合する。O型はA/B抗原がなく万能供血者（赤血球）、AB型は抗A/抗Bがなく万能受血者。(C3.2.7)", "須核對捐血者紅血球糖蛋白抗原與受血者血漿抗體。O 型無 A/B 抗原為萬能紅血球捐血者；AB 型無抗 A/抗 B 為萬能受血者。(C3.2.7)", "공혈자 적혈구 당단백질 항원과 수혈자 혈장 항체를 대조한다. O형은 A/B 항원이 없어 만능 적혈구 공혈자, AB형은 항A/항B가 없어 만능 수혈자이다. (C3.2.7)"),
    moreAboTitle: L("ABO 4×4 compatibility table (Donor ↓ × Recipient →)", "ABO 4×4 適合表（供血者 ↓ × 受血者 →）", "ABO 4×4 相容對照表（捐血者 ↓ × 受血者 →）", "ABO 4×4 적합표 (공혈자 ↓ × 수혈자 →)"),
    moreAboNote: L("Glycoproteins on erythrocyte membranes act as self vs non-self recognition markers. In standard packed red blood cell transfusions, compatibility depends on whether the recipient's plasma antibodies bind the donor's RBC antigens — triggering agglutination (clumping that blocks capillaries) and haemolysis (cell rupture).", "赤血球膜上の糖タンパク質は自己と非自己を見分ける標識（抗原）です。濃厚赤血球輸血では、受血者の血漿抗体が供血者の赤血球抗原に結合するかで適合性が決まり、不適合では凝集（毛細血管の閉塞）や溶血（赤血球の破壊）が起こります。", "紅血球膜上的糖蛋白作為識別自體與非自體的抗原分子。在標準紅血球輸血中，相容性取決於受血者血漿抗體會否結合捐血者紅血球抗原——若結合便會引發凝集（堵塞微血管）和溶血（紅血球破裂）。", "적혈구 막의 당단백질은 자기와 비자기를 구분하는 인식 표지(항원)이다. 적혈구 수혈의 적합성은 수혈자 혈장의 항체가 공혈자 적혈구 항원에 결합하는지에 달려 있으며, 불일치 시 모세혈관을 막는 응집과 적혈구가 터지는 용혈이 일어난다."),

    /* --- Tab 1: Herd Immunity Simulator --- */
    herdAria: L("10 by 10 community grid simulating vaccination coverage and herd immunity", "ワクチン接種率と集団免疫をシミュレートする10×10の集団グリッド", "模擬疫苗接種率與群體免疫的 10×10 人群網格", "백신 접종률과 집단 면역을 모의실험하는 10×10 인구 격자"),
    vaccSlider: L("Population vaccinated", "ワクチン接種率", "人口疫苗接種率", "백신 접종률"),
    r0Lbl: L("Pathogen infectivity (R₀)", "病原体の感染力 (R₀)", "病原體傳染力 (R₀)", "병원체 감염력 (R₀)"),
    r0Mod: L("Moderate (R₀ ≈ 2.5)", "中程度 (R₀ ≈ 2.5)", "中等 (R₀ ≈ 2.5)", "보통 (R₀ ≈ 2.5)"),
    r0High: L("High (R₀ ≈ 5)", "高い (R₀ ≈ 5)", "高 (R₀ ≈ 5)", "높음 (R₀ ≈ 5)"),
    hitStatusAbove: L("Above herd immunity threshold ({hit}%)", "集団免疫閾値 ({hit}%) 以上", "高於群體免疫閾值 ({hit}%)", "집단 면역 역치 ({hit}%) 이상"),
    hitStatusBelow: L("Below herd immunity threshold ({hit}%)", "集団免疫閾値 ({hit}%) 未満", "低於群體免疫閾值 ({hit}%)", "집단 면역 역치 ({hit}%) 미만"),
    statInf: L("Currently infected", "現在の感染者", "目前感染", "현재 감염"),
    statProt: L("Unvacc. protected", "非接種者の防御率", "未接種者間接受保護", "미접종자 간접 보호"),
    statImm: L("Immune (vaccinated)", "免疫あり（接種）", "已免疫（接種）", "면역 (백신 접종)"),
    statRec: L("Recovered", "回復（自然免疫）", "已康復", "회복"),
    legSus: L("Susceptible", "未接種・感受性", "易感（未接種）", "감수성(미접종)"),
    legImm: L("Immune (vaccinated)", "免疫（接種済）", "免疫（已接種）", "면역(백신)"),
    legInf: L("Infected", "感染中", "感染中", "감염됨"),
    legRec: L("Recovered", "回復", "已康復", "회복됨"),
    svgPopTitle: L("100 individuals", "100人 (10×10)", "100 個個體", "100명 (10×10)"),
    svgWave: L("Wave {w}", "波 {w}", "第 {w} 波", "{w}파"),
    svgHit: L("HIT", "閾値", "閾值", "역치"),
    svgVacc: L("Immune", "接種率", "接種率", "접종률"),
    herdMsgReady: L("Pathogen introduced at Wave {w}. Press <strong>Play</strong> or <strong>Step</strong> to observe how transmission chains behave at {v}% vaccination (threshold {hit}%).", "第{w}波で病原体が侵入しました。接種率 {v}%（閾値 {hit}%）で感染の連鎖がどうなるか<strong>再生</strong>または<strong>1ステップ</strong>で確認しましょう。", "病原體已於第 {w} 波進入人群。按<strong>播放</strong>或<strong>逐步</strong>，觀察在 {v}% 接種率（閾值 {hit}%）下傳播鏈的演變。", "{w}파에서 병원체가 유입되었다. <strong>재생</strong> 또는 <strong>단계</strong>를 눌러 접종률 {v}%(역치 {hit}%)에서 전파 사슬이 어떻게 되는지 관찰하시오."),
    herdMsgClean: L("Clean community ({v}% vaccinated). Click <strong>Introduce pathogen</strong>, <strong>Play</strong>, or <strong>Step</strong> to introduce a case and track transmission.", "清潔な集団（接種率 {v}%）です。<strong>病原体を導入</strong>、<strong>再生</strong>、または<strong>1ステップ</strong>を押して感染を発生させましょう。", "尚未出現個案（接種率 {v}%）。按<strong>引入病原體</strong>、<strong>播放</strong>或<strong>逐步</strong>引入首例並追蹤傳播。", "깨끗한 집단(접종률 {v}%)이다. <strong>병원체 유입</strong>, <strong>재생</strong> 또는 <strong>단계</strong>를 눌러 첫 감염을 시작하고 전파를 추적하시오."),
    herdMsgSpreading: L("<strong>Wave {w}:</strong> {inf} actively infected. Because vaccination ({v}%) is {rel} the threshold ({hit}%), transmission chains are {chain}.", "<strong>第{w}波：</strong>現在 {inf} 人が感染中です。接種率 ({v}%) が閾値 ({hit}%) {rel}ため、感染の連鎖が{chain}。", "<strong>第 {w} 波：</strong>現有 {inf} 人感染。由於接種率 ({v}%) {rel}閾值 ({hit}%)，傳播鏈正在{chain}。", "<strong>{w}파:</strong> 현재 {inf}명이 감염되었다. 접종률({v}%)이 역치({hit}%) {rel} 전파 사슬이 {chain}."),
    relAbove: L("at or above", "以上である", "達到或高於", "이상이므로"),
    relBelow: L("below", "未満である", "低於", "미만이므로"),
    chainBroken: L("breaking rapidly", "急速に断ち切られています", "迅速中斷", "빠르게 끊어지고 있다"),
    chainSpreading: L("spreading through unvaccinated contacts", "非接種者の間で広がっています", "在未接種者之間蔓延", "미접종자 접촉을 통해 퍼지고 있다"),
    herdMsgDoneGood: L("<strong>Outbreak ended at Wave {w}!</strong> Herd immunity broke the chains of transmission: <strong>{prot}%</strong> of unvaccinated individuals ({sLeft}/{unv}) were protected indirectly!", "<strong>第{w}波で終息！</strong>集団免疫が感染の連鎖を断ち切り、非接種者の <strong>{prot}%</strong>（{sLeft}/{unv}人）が間接的に守られました！", "<strong>疫情於第 {w} 波結束！</strong>群體免疫成功中斷傳播鏈：<strong>{prot}%</strong> 的未接種者（{sLeft}/{unv}）獲得了間接保護！", "<strong>{w}파에서 유행 종료!</strong> 집단 면역이 전파 사슬을 끊어 미접종자의 <strong>{prot}%</strong>({sLeft}/{unv}명)가 간접적으로 보호되었다!"),
    herdMsgDoneLucky: L("<strong>Outbreak ended early at Wave {w}.</strong> Although vaccination is below the {hit}% threshold, this stochastic run died out early with <strong>{prot}%</strong> of unvaccinated ({sLeft}/{unv}) spared. Re-running can still trigger a larger outbreak.", "<strong>第{w}波で早期終息。</strong>接種率は閾値 {hit}% 未満ですが、今回の確率的シミュレーションでは偶然早く収まり、非接種者の <strong>{prot}%</strong>（{sLeft}/{unv}人）が感染を免れました。再実行すると大規模な流行が起こり得ます。", "<strong>疫情於第 {w} 波提前結束。</strong>雖然接種率低於 {hit}% 閾值，但本次隨機模擬提早熄滅，<strong>{prot}%</strong> 的未接種者（{sLeft}/{unv}）未受感染；重新模擬仍可能爆發較大疫情。", "<strong>{w}파에서 조기 종료.</strong> 접종률이 역치 {hit}% 미만이지만 이번 확률적 실행에서는 우연히 일찍 잦아들어 미접종자의 <strong>{prot}%</strong>({sLeft}/{unv}명)가 감염을 피했다. 다시 실행하면 큰 유행이 발생할 수 있다."),
    herdMsgDoneBad: L("<strong>Outbreak ended at Wave {w}.</strong> Below the {hit}% threshold, transmission chains reached most susceptible individuals — only <strong>{prot}%</strong> of unvaccinated ({sLeft}/{unv}) escaped infection.", "<strong>第{w}波で終息。</strong>閾値 {hit}% 未満のため感染が非接種者の多くに広がり、感染を免れた非接種者は <strong>{prot}%</strong>（{sLeft}/{unv}人）にとどまりました。", "<strong>疫情於第 {w} 波結束。</strong>由於接種率低於 {hit}% 閾值，傳播鏈波及大多數易感者——只有 <strong>{prot}%</strong> 的未接種者（{sLeft}/{unv}）倖免。", "<strong>{w}파에서 유행 종료.</strong> 역치 {hit}% 미만이어서 전파 사슬이 대부분의 감수성 개체에 도달했다 — 미접종자의 <strong>{prot}%</strong>({sLeft}/{unv}명)만 감염을 피했다."),
    examHerd: L("Vaccination introduces harmless antigens (or mRNA) to build memory cells without severe disease. Above the herd immunity threshold (1 − 1/R₀), transmission chains break and protect unvaccinated people (C3.2.16–C3.2.17).", "ワクチンは無害な抗原（またはmRNA）で発症させずに記憶細胞を作る。集団免疫閾値 (1 − 1/R₀) を超えると感染連鎖が切れ、非接種者も守られる (C3.2.16–C3.2.17)。", "疫苗藉無害抗原（或 mRNA）刺激產生記憶細胞而不引起重症。接種率高於群體免疫閾值 (1 − 1/R₀) 時，傳播鏈中斷並間接保護未接種者 (C3.2.16–C3.2.17)。", "백신은 해롭지 않은 항원(또는 mRNA)으로 중증 없이 기억 세포를 만든다. 집단 면역 역치(1 − 1/R₀)를 넘으면 전파 사슬이 끊겨 미접종자도 보호된다 (C3.2.16–C3.2.17)."),
    moreHerd: L("How herd immunity threshold works: each infected person would infect R₀ people in a fully susceptible population. If fraction p is immune, effective R = R₀(1 − p). When R < 1 (so p > 1 − 1/R₀), each case produces fewer than 1 new case and the outbreak dies out. For R₀ = 2.5, threshold = 60%; for R₀ = 5, threshold = 80%. This 10×10 grid model assumes uniform immunity and random + neighbour contacts. (Syllabus C3.2.16–C3.2.17)", "集団免疫閾値の仕組み：全員が感受性のとき1人が R₀ 人にうつします。割合 p が免疫をもつと実効再生産数 R = R₀(1 − p) となります。R < 1（すなわち p > 1 − 1/R₀）なら流行は自然に終息します。R₀ = 2.5 で閾値は 60%、R₀ = 5 で 80% です。この10×10モデルは均一な免疫と近隣＋集団接触を仮定しています。(シラバス C3.2.16–C3.2.17)", "群體免疫閾值原理：若全體易感，每位患者平均傳染 R₀ 人；當比例 p 具備免疫時，有效再生數 R = R₀(1 − p)。當 R < 1（即 p > 1 − 1/R₀）時疫情便逐漸熄滅。R₀ = 2.5 時閾值為 60%；R₀ = 5 時為 80%。此 10×10 模型假設免疫保護均勻並結合鄰近及隨機社區接觸。(課程大綱 C3.2.16–C3.2.17)", "집단 면역 역치의 원리: 모두가 감수성일 때 1명이 R₀명을 감염시킨다. 비율 p가 면역이면 유효 재생산수 R = R₀(1 − p)가 된다. R < 1(즉 p > 1 − 1/R₀)이면 유행은 사그라든다. R₀ = 2.5일 때 역치는 60%, R₀ = 5일 때 80%이다. 이 10×10 모형은 균일한 면역과 이웃 및 무작위 접촉을 가정한다. (교육과정 C3.2.16–C3.2.17)")
  };

  function fmt(str, vars) {
    return String(str).replace(/\{(\w+)\}/g, function (m, k) {
      return vars[k] != null ? vars[k] : m;
    });
  }

  /* ========================== Clonal SVG Helpers ========================== */
  function antibodyPath(x, y, scale, rot, col) {
    var sc = scale || 1, r = rot || 0, c = col || "var(--accent)";
    return '<g transform="translate(' + f1(x) + " " + f1(y) + ") rotate(" + r + ") scale(" + sc + ')">' +
      '<path d="M0,7 L0,0 M0,0 L-5,-5 M0,0 L5,-5" fill="none" stroke="' + c + '" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>' +
      "</g>";
  }

  function antigenTri(x, y, rot, col) {
    var c = col || "var(--bad)";
    return '<g transform="translate(' + f1(x) + " " + f1(y) + ") rotate(" + (rot || 0) + ')">' +
      '<polygon points="0,-5 4.5,3 -4.5,3" fill="' + c + '" stroke="var(--surface)" stroke-width="0.9"/>' +
      "</g>";
  }

  function pathogenBadge(cx, cy, r, col, tLabel) {
    var c = col || "var(--bad)";
    var s = '<circle cx="' + f1(cx) + '" cy="' + f1(cy) + '" r="' + f1(r) + '" fill="var(--bad-soft)" stroke="' + c + '" stroke-width="1.8"/>';
    for (var a = 0; a < 360; a += 60) {
      var rad = a * Math.PI / 180;
      s += antigenTri(cx + (r + 3) * Math.cos(rad), cy + (r + 3) * Math.sin(rad), a + 90, c);
    }
    if (tLabel) s += '<text x="' + f1(cx) + '" y="' + f1(cy + r + 17) + '" text-anchor="middle" style="font-weight:700;fill:var(--bad)">' + esc(tLabel) + "</text>";
    return s;
  }

  // Antibody curve profile (days 0..60)
  function primaryAb(day) {
    if (day < 4) return 0.02;
    if (day < 14) {
      var u = (day - 4) / 10;
      return 0.02 + 0.28 * (u * u * (3 - 2 * u));
    }
    if (day <= 35) {
      var v = (day - 14) / 21;
      return 0.30 - 0.23 * Math.pow(v, 0.85);
    }
    return 0.07;
  }
  function secondaryAb(day) {
    if (day < 35) return primaryAb(day);
    if (day < 36.2) return 0.07 + 0.03 * ((day - 35) / 1.2);
    if (day < 43) {
      var u = (day - 36.2) / 6.8;
      return 0.10 + 0.84 * Math.sin(u * Math.PI / 2);
    }
    var v = (day - 43) / 17;
    return 0.94 - 0.16 * v;
  }

  function drawClonalSvg(stage, t) {
    var s = "";
    // Top stage frame
    s += '<rect x="6" y="4" width="408" height="174" rx="5" fill="var(--surface-2)" stroke="var(--line)" stroke-width="1.2"/>';
    s += '<rect x="12" y="10" width="76" height="20" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1"/>';
    s += '<text x="50" y="24" text-anchor="middle" style="font-weight:700;fill:var(--accent-ink);font-size:12px">' + esc(fmt(t(T.stageWord), { i: stage + 1 })) + "</text>";
    s += '<text x="248" y="24" text-anchor="middle" style="font-weight:700;font-size:13px">' + esc(t(T.stages[stage].short)) + "</text>";

    if (stage === 0) {
      // Stage 1: Pathogen engulfed by phagocyte, displaying antigen
      s += pathogenBadge(48, 92, 14, "var(--bad)", t(T.svgPathogen));
      s += '<path d="M72,92 L106,92" stroke="var(--ink-2)" stroke-width="2" marker-end="none"/>';
      s += '<polygon points="112,92 103,87 103,97" fill="var(--ink-2)"/>';

      // Phagocyte amoeboid blob
      s += '<path d="M132,74 C122,52 152,38 186,44 C218,38 248,54 246,84 C252,114 230,148 194,146 C158,150 124,132 132,102 C142,96 142,84 132,74 Z" fill="var(--theme-c-soft)" stroke="var(--theme-c)" stroke-width="2.2"/>';
      // Lobed nucleus + phagosome + lysosome
      s += '<path d="M168,66 C158,66 156,82 168,84 C178,86 184,74 176,66 Z" fill="var(--theme-c)" fill-opacity="0.32" stroke="var(--theme-c)" stroke-width="1.3"/>';
      s += '<circle cx="192" cy="108" r="14" fill="var(--surface)" stroke="var(--theme-c)" stroke-width="1.4" stroke-dasharray="3 2"/>';
      s += '<circle cx="192" cy="108" r="6" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1.2"/>';
      s += '<circle cx="164" cy="118" r="7" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.2"/>';
      // Displayed antigen on right membrane
      s += '<path d="M246,84 L260,84" stroke="var(--theme-c)" stroke-width="3" stroke-linecap="round"/>';
      s += antigenTri(264, 84, 90, "var(--bad)");
      s += '<text x="188" y="166" text-anchor="middle" style="font-weight:700;fill:var(--theme-c)">' + esc(t(T.svgPhagocyte)) + "</text>";
      // Callout box for displayed antigen
      s += '<line x1="274" y1="84" x2="306" y2="84" stroke="var(--bad)" stroke-width="1.5" stroke-dasharray="3 2"/>';
      s += '<rect x="308" y="64" width="96" height="40" rx="4" fill="var(--surface)" stroke="var(--bad)" stroke-width="1.5"/>';
      s += antigenTri(324, 84, 90, "var(--bad)");
      s += '<text x="364" y="88" text-anchor="middle" style="font-weight:700;fill:var(--bad)">' + esc(t(T.svgAntigen)) + "</text>";
    } else if (stage === 1) {
      // Stage 2: Phagocyte displaying antigen + matching vs non-matching helper T
      s += '<path d="M36,74 C28,50 62,40 94,46 C126,42 148,62 146,92 C148,124 124,148 90,146 C54,148 26,126 36,74 Z" fill="var(--theme-c-soft)" stroke="var(--theme-c)" stroke-width="2.2"/>';
      s += '<path d="M74,76 C64,76 64,92 74,94 C84,96 86,80 74,76 Z" fill="var(--theme-c)" fill-opacity="0.32" stroke="var(--theme-c)" stroke-width="1.2"/>';
      s += '<line x1="146" y1="82" x2="162" y2="82" stroke="var(--theme-c)" stroke-width="3"/>';
      s += antigenTri(166, 82, 90, "var(--bad)");
      s += '<line x1="145" y1="112" x2="161" y2="112" stroke="var(--theme-c)" stroke-width="3"/>';
      s += antigenTri(165, 112, 90, "var(--bad)");
      s += '<text x="90" y="166" text-anchor="middle" style="font-weight:700;fill:var(--theme-c)">' + esc(t(T.svgPhagocyte)) + "</text>";

      // Non-matching helper T at top right (square notch receptor)
      s += '<g opacity="0.58">';
      s += '<circle cx="292" cy="64" r="20" fill="var(--surface)" stroke="var(--muted)" stroke-width="1.8" stroke-dasharray="4 2"/>';
      s += '<path d="M272,64 L256,64 M256,57 L249,57 L249,71 L256,71" fill="none" stroke="var(--muted)" stroke-width="2"/>';
      s += '<path d="M188,78 Q216,66 238,64" fill="none" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="3 3"/>';
      s += '<path d="M225,58 L235,70 M235,58 L225,70" stroke="var(--bad)" stroke-width="2.2" stroke-linecap="round"/>';
      s += '<text x="356" y="68" text-anchor="middle" style="fill:var(--muted);font-size:12px">' + esc(t(T.svgNonMatch)) + "</text>";
      s += "</g>";

      // Matching helper T binding at lower middle-right
      s += '<circle cx="236" cy="116" r="25" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="2.4"/>';
      s += '<circle cx="238" cy="116" r="12" fill="var(--warn)" fill-opacity="0.28" stroke="var(--warn)" stroke-width="1.2"/>';
      // Complementary V-notch receptor gripping antigen at 166,112
      s += '<path d="M211,112 L177,112 M177,106 L168,112 L177,118" fill="none" stroke="var(--warn)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>';
      s += '<text x="236" y="166" text-anchor="middle" style="font-weight:700;fill:var(--warn)">' + esc(t(T.svgHelperT)) + "</text>";
      s += '<text x="342" y="120" text-anchor="middle" style="font-weight:700;fill:var(--good)">✓ ' + esc(t(T.svgActivate)) + "</text>";
    } else if (stage === 2) {
      // Stage 3: Activated Helper T activates matching B-lymphocyte
      s += '<circle cx="76" cy="100" r="26" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="2.4"/>';
      s += '<circle cx="76" cy="100" r="12" fill="var(--warn)" fill-opacity="0.28" stroke="var(--warn)" stroke-width="1.2"/>';
      s += '<text x="76" y="152" text-anchor="middle" style="font-weight:700;fill:var(--warn)">' + esc(t(T.svgHelperT)) + "</text>";

      // Cytokine activation arrows
      s += '<path d="M110,94 Q158,86 196,104" fill="none" stroke="var(--warn)" stroke-width="2.2" stroke-dasharray="4 3"/>';
      s += '<polygon points="202,107 192,108 197,99" fill="var(--warn)"/>';
      s += '<circle cx="144" cy="91" r="3" fill="var(--warn)"/><circle cx="162" cy="93" r="3" fill="var(--warn)"/><circle cx="178" cy="97" r="3" fill="var(--warn)"/>';
      s += '<text x="158" y="80" text-anchor="middle" style="font-weight:700;fill:var(--warn)">' + esc(t(T.svgActivate)) + "</text>";

      // Non-matching B-cell top right
      s += '<g opacity="0.55">';
      s += '<circle cx="330" cy="58" r="18" fill="var(--surface)" stroke="var(--muted)" stroke-width="1.6" stroke-dasharray="4 2"/>';
      s += '<text x="330" y="62" text-anchor="middle" style="fill:var(--muted);font-size:12px">B</text>';
      s += '<text x="330" y="88" text-anchor="middle" style="fill:var(--muted);font-size:11.5px">' + esc(t(T.svgNonMatch)) + "</text>";
      s += "</g>";

      // Matching B-lymphocyte lower middle-right
      s += '<circle cx="240" cy="116" r="27" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.5"/>';
      s += '<circle cx="240" cy="116" r="13" fill="var(--accent)" fill-opacity="0.24" stroke="var(--accent)" stroke-width="1.2"/>';
      s += '<text x="240" y="121" text-anchor="middle" style="font-weight:800;fill:var(--accent-ink)">B</text>';
      // B-cell receptor holding antigen
      s += antibodyPath(276, 116, 1.1, 90, "var(--accent)");
      s += antigenTri(286, 116, -90, "var(--bad)");
      s += '<text x="240" y="164" text-anchor="middle" style="font-weight:700;fill:var(--accent-ink)">' + esc(t(T.svgBcell)) + "</text>";
    } else if (stage === 3) {
      // Stage 4: Clonal multiplication -> Plasma cells (antibodies) + Memory cells
      s += '<circle cx="52" cy="100" r="22" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.2"/>';
      s += '<text x="52" y="105" text-anchor="middle" style="font-weight:800;fill:var(--accent-ink)">B</text>';
      s += '<text x="52" y="140" text-anchor="middle" style="font-weight:700;fill:var(--accent-ink)">' + esc(t(T.svgBcell)) + "</text>";

      // Branching mitosis arrows
      s += '<path d="M78,94 L126,64" stroke="var(--accent)" stroke-width="2"/>';
      s += '<polygon points="132,61 122,61 127,69" fill="var(--accent)"/>';
      s += '<path d="M78,108 L126,136" stroke="var(--ahl)" stroke-width="2"/>';
      s += '<polygon points="132,139 127,131 122,139" fill="var(--ahl)"/>';
      s += '<text x="102" y="54" text-anchor="middle" style="font-size:11.5px;fill:var(--ink-2)">' + esc(t(T.svgMitosis)) + "</text>";

      // Plasma cells cluster (top right)
      var px = [[156, 56], [190, 56], [172, 86]];
      px.forEach(function (p) {
        s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="14" ry="11" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>';
        s += '<path d="M' + (p[0] - 5) + "," + (p[1] - 3) + " h10 M" + (p[0] - 6) + "," + (p[1] + 2) + ' h12" stroke="var(--accent)" stroke-width="1.2"/>';
      });
      s += '<text x="172" y="112" text-anchor="middle" style="font-weight:700;fill:var(--accent-ink)">' + esc(t(T.svgPlasma)) + "</text>";

      // Secreted antibodies + neutralised pathogen
      s += antibodyPath(236, 54, 1.1, 90, "var(--accent)");
      s += antibodyPath(252, 74, 1.1, 70, "var(--accent)");
      s += antibodyPath(234, 88, 1.1, 110, "var(--accent)");
      s += pathogenBadge(330, 72, 13, "var(--bad)", "");
      s += antibodyPath(311, 66, 0.95, 115, "var(--accent)");
      s += antibodyPath(349, 78, 0.95, -65, "var(--accent)");
      s += '<text x="330" y="112" text-anchor="middle" style="font-weight:700;fill:var(--accent-ink)">' + esc(t(T.svgAntibodies)) + "</text>";

      // Memory cells (bottom right)
      [158, 200].forEach(function (mx) {
        s += '<circle cx="' + mx + '" cy="144" r="14" fill="var(--ahl-soft)" stroke="var(--ahl)" stroke-width="2.2"/>';
        s += '<text x="' + mx + '" y="149" text-anchor="middle" style="font-weight:800;fill:var(--ahl)">M</text>';
      });
      s += '<text x="292" y="149" text-anchor="middle" style="font-weight:700;fill:var(--ahl)">' + esc(t(T.svgMemory)) + "</text>";
    } else {
      // Stage 5: Secondary exposure -> Memory cells explode into plasma cells & flood of antibodies
      s += pathogenBadge(44, 72, 12, "var(--bad)", t(T.svgExp2));
      [98, 98].forEach(function (mx, idx) {
        var my = idx === 0 ? 64 : 114;
        s += '<circle cx="' + mx + '" cy="' + my + '" r="16" fill="var(--ahl-soft)" stroke="var(--ahl)" stroke-width="2.4"/>';
        s += '<text x="' + mx + '" y="' + (my + 5) + '" text-anchor="middle" style="font-weight:800;fill:var(--ahl)">M</text>';
      });
      s += '<text x="98" y="150" text-anchor="middle" style="font-weight:700;fill:var(--ahl)">' + esc(t(T.svgMemory)) + "</text>";

      // Rapid burst arrows
      s += '<path d="M120,88 L158,88" stroke="var(--ahl)" stroke-width="2.8"/>';
      s += '<polygon points="166,88 156,82 156,94" fill="var(--ahl)"/>';

      // Large clone of plasma cells
      var pc = [[188, 56], [220, 56], [188, 88], [220, 88], [204, 120], [236, 120]];
      pc.forEach(function (p) {
        s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="13" ry="10" fill="var(--ahl-soft)" stroke="var(--ahl)" stroke-width="2"/>';
      });
      s += '<text x="210" y="150" text-anchor="middle" style="font-weight:700;fill:var(--ahl)">' + esc(t(T.svgPlasma)) + "</text>";

      // Massive antibody wave
      var abs = [[276, 50], [296, 62], [274, 78], [298, 92], [276, 108], [302, 122], [326, 64], [330, 102]];
      abs.forEach(function (ab, idx) {
        s += antibodyPath(ab[0], ab[1], 1.0, 75 + (idx % 3) * 18, "var(--ahl)");
      });
      s += pathogenBadge(372, 86, 13, "var(--bad)", "");
      s += antibodyPath(354, 76, 1.0, 120, "var(--ahl)");
      s += antibodyPath(354, 96, 1.0, 60, "var(--ahl)");
      s += '<text x="330" y="150" text-anchor="middle" style="font-weight:700;fill:var(--ahl)">' + esc(t(T.svgAntibodies)) + " ↑↑</text>";
    }

    // Bottom zone: Blood Antibody Concentration vs Days graph
    var gx0 = 52, gx1 = 398, gyTop = 204, gyBase = 284;
    var gw = gx1 - gx0, gh = gyBase - gyTop;
    function GX(day) { return gx0 + (day / 60) * gw; }
    function GY(val) { return gyBase - val * gh; }

    s += '<rect x="6" y="184" width="408" height="126" rx="5" fill="var(--surface)" stroke="var(--line)" stroke-width="1.2"/>';
    s += '<text x="52" y="198" style="font-weight:700;font-size:12px">' + esc(t(T.svgGraphTitle)) + "</text>";

    // Gridlines
    [0.25, 0.5, 0.75, 1.0].forEach(function (v) {
      s += '<line x1="' + gx0 + '" y1="' + f1(GY(v)) + '" x2="' + gx1 + '" y2="' + f1(GY(v)) + '" stroke="var(--line)" stroke-width="1"/>';
    });

    // Axes
    s += '<path d="M' + gx0 + " " + gyTop + " L" + gx0 + " " + gyBase + " L" + gx1 + " " + gyBase + '" fill="none" stroke="var(--ink-2)" stroke-width="1.6"/>';
    [0, 14, 28, 42, 56].forEach(function (d) {
      var px = GX(d);
      s += '<line x1="' + f1(px) + '" y1="' + gyBase + '" x2="' + f1(px) + '" y2="' + (gyBase + 4) + '" stroke="var(--ink-2)" stroke-width="1.2"/>';
      s += '<text x="' + f1(px) + '" y="' + (gyBase + 15) + '" text-anchor="middle" style="fill:var(--muted);font-size:11.5px">' + d + "</text>";
    });
    s += '<text x="404" y="299" text-anchor="end" style="fill:var(--muted);font-size:11.5px">' + esc(t(T.svgDays)) + "</text>";

    // Exposure markers
    s += '<line x1="' + f1(GX(0)) + '" y1="' + gyTop + '" x2="' + f1(GX(0)) + '" y2="' + gyBase + '" stroke="var(--bad)" stroke-width="1.2" stroke-dasharray="3 2"/>';
    s += '<text x="' + f1(GX(0) + 4) + '" y="216" style="font-size:11px;font-weight:700;fill:var(--bad)">' + esc(t(T.svgExp1)) + "</text>";
    s += '<line x1="' + f1(GX(35)) + '" y1="' + gyTop + '" x2="' + f1(GX(35)) + '" y2="' + gyBase + '" stroke="var(--ahl)" stroke-width="1.3" stroke-dasharray="3 2"/>';
    s += '<text x="' + f1(GX(35) - 4) + '" y="216" text-anchor="end" style="font-size:11px;font-weight:700;fill:var(--ahl)">' + esc(t(T.svgExp2)) + "</text>";

    // Faint reference path across all 60 days
    var refP = "", refS = "";
    for (var d1 = 0; d1 <= 35; d1 += 0.5) {
      refP += (d1 === 0 ? "M" : " L") + f1(GX(d1)) + " " + f1(GY(primaryAb(d1)));
    }
    for (var d2 = 35; d2 <= 60; d2 += 0.5) {
      refS += (d2 === 35 ? "M" : " L") + f1(GX(d2)) + " " + f1(GY(secondaryAb(d2)));
    }
    s += '<path d="' + refP + '" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-dasharray="3 3" opacity="0.32"/>';
    s += '<path d="' + refS + '" fill="none" stroke="var(--ahl)" stroke-width="1.6" stroke-dasharray="3 3" opacity="0.32"/>';

    // Active progress up to current stage
    var endDay = [3, 5.5, 8.5, 35, 60][stage];
    var actP = "";
    for (var dp = 0; dp <= Math.min(35, endDay); dp += 0.5) {
      actP += (dp === 0 ? "M" : " L") + f1(GX(dp)) + " " + f1(GY(primaryAb(dp)));
    }
    s += '<path d="' + actP + '" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/>';
    if (stage === 4) {
      var actS = "";
      for (var ds = 35; ds <= 60; ds += 0.5) {
        actS += (ds === 35 ? "M" : " L") + f1(GX(ds)) + " " + f1(GY(secondaryAb(ds)));
      }
      s += '<path d="' + actS + '" fill="none" stroke="var(--ahl)" stroke-width="3.2" stroke-linecap="round"/>';
      s += '<circle cx="' + f1(GX(43)) + '" cy="' + f1(GY(secondaryAb(43))) + '" r="4.5" fill="var(--ahl)" stroke="var(--surface)" stroke-width="1.4"/>';
      s += '<text x="' + f1(GX(44)) + '" y="' + f1(GY(secondaryAb(43)) - 5) + '" style="font-weight:700;fill:var(--ahl);font-size:11.5px">' + esc(t(T.svgSecondary)) + "</text>";
    }
    if (stage >= 3) {
      s += '<circle cx="' + f1(GX(14)) + '" cy="' + f1(GY(primaryAb(14))) + '" r="4" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.4"/>';
      s += '<text x="' + f1(GX(14)) + '" y="' + f1(GY(primaryAb(14)) - 8) + '" text-anchor="middle" style="font-weight:700;fill:var(--accent-ink);font-size:11.5px">' + esc(t(T.svgPrimary)) + "</text>";
    }
    if (stage < 3) {
      s += '<rect x="' + f1(GX(0)) + '" y="' + gyTop + '" width="' + f1(GX(endDay) - GX(0)) + '" height="' + gh + '" fill="var(--accent-soft)" opacity="0.5"/>';
      s += '<circle cx="' + f1(GX(endDay)) + '" cy="' + f1(GY(primaryAb(endDay))) + '" r="4.5" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.4"/>';
      s += '<text x="' + f1(GX(endDay) + 5) + '" y="' + f1(GY(primaryAb(endDay)) - 7) + '" style="font-weight:700;fill:var(--accent-ink);font-size:11.5px">' + esc(t(T.svgLag)) + "</text>";
    }
    return s;
  }

  /* ========================== ABO Checker Logic & SVG ========================== */
  var ABO_TYPES = ["O", "A", "B", "AB"];
  var ABO_INFO = {
    O:  { hasA: false, hasB: false, antiA: true,  antiB: true },
    A:  { hasA: true,  hasB: false, antiA: false, antiB: true },
    B:  { hasA: false, hasB: true,  antiA: true,  antiB: false },
    AB: { hasA: true,  hasB: true,  antiA: false, antiB: false }
  };

  function checkAbo(donor, recip) {
    var d = ABO_INFO[donor], r = ABO_INFO[recip];
    var clashA = d.hasA && r.antiA;
    var clashB = d.hasB && r.antiB;
    return { ok: !clashA && !clashB, clashA: clashA, clashB: clashB };
  }

  function rbcWithAntigens(cx, cy, r, hasA, hasB, clumped) {
    var s = '<circle cx="' + f1(cx) + '" cy="' + f1(cy) + '" r="' + f1(r) + '" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="2"/>';
    s += '<ellipse cx="' + f1(cx) + '" cy="' + f1(cy) + '" rx="' + f1(r * 0.48) + '" ry="' + f1(r * 0.34) + '" fill="var(--bad)" fill-opacity="0.22"/>';
    if (clumped) {
      s += '<path d="M' + f1(cx - r + 2) + " " + f1(cy - r + 2) + " l5,4 M" + f1(cx + r - 2) + " " + f1(cy + r - 2) + ' l-5,-4" stroke="var(--bad)" stroke-width="1.6" stroke-dasharray="2 2"/>';
    }
    var angles = [0, 60, 120, 180, 240, 300];
    angles.forEach(function (deg, idx) {
      var rad = deg * Math.PI / 180;
      var px = cx + (r + 3.5) * Math.cos(rad);
      var py = cy + (r + 3.5) * Math.sin(rad);
      if (hasA && (!hasB || idx % 2 === 0)) {
        s += antigenTri(px, py, deg + 90, "var(--bad)");
      } else if (hasB) {
        s += '<circle cx="' + f1(px) + '" cy="' + f1(py) + '" r="4" fill="var(--warn)" stroke="var(--surface)" stroke-width="0.9"/>';
      }
    });
    return s;
  }

  function aboAntibody(x, y, kind, rot) {
    var col = kind === "A" ? "var(--bad)" : "var(--warn)";
    var tip = kind === "A"
      ? '<path d="M-5,-5 L-2,-9 M-5,-5 L-8,-8 M5,-5 L2,-9 M5,-5 L8,-8" fill="none" stroke="' + col + '" stroke-width="1.8" stroke-linecap="round"/>'
      : '<path d="M-7,-7 A3.5,3.5 0 0,0 -2,-6 M2,-6 A3.5,3.5 0 0,0 7,-7" fill="none" stroke="' + col + '" stroke-width="1.8" stroke-linecap="round"/>';
    return '<g transform="translate(' + f1(x) + " " + f1(y) + ") rotate(" + (rot || 0) + ')">' +
      '<path d="M0,7 L0,0 M0,0 L-5,-5 M0,0 L5,-5" fill="none" stroke="' + col + '" stroke-width="2.1" stroke-linecap="round"/>' +
      tip + "</g>";
  }

  function drawAboSvg(donor, recip, t) {
    var d = ABO_INFO[donor], r = ABO_INFO[recip], res = checkAbo(donor, recip);
    var s = "";
    // Left box: Donor RBCs
    s += '<rect x="8" y="8" width="150" height="190" rx="5" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.3"/>';
    s += '<text x="83" y="27" text-anchor="middle" style="font-weight:700">' + esc(t(T.svgDonor)) + "</text>";
    s += '<text x="83" y="45" text-anchor="middle" style="font-weight:800;font-size:14px;fill:var(--accent-ink)">' + esc(t(T.svgType)) + " " + donor + "</text>";
    s += rbcWithAntigens(58, 96, 19, d.hasA, d.hasB, false);
    s += rbcWithAntigens(108, 128, 19, d.hasA, d.hasB, false);
    if (!d.hasA && !d.hasB) {
      s += '<text x="83" y="182" text-anchor="middle" style="fill:var(--muted);font-size:12px">' + esc(t(T.svgNoAg)) + "</text>";
    } else {
      var agTxt = (d.hasA && d.hasB) ? (t(T.svgAgA) + " + " + t(T.svgAgB)) : (d.hasA ? t(T.svgAgA) : t(T.svgAgB));
      s += '<text x="83" y="182" text-anchor="middle" style="font-weight:700;font-size:12px">' + esc(agTxt) + "</text>";
    }

    // Center transfusion arrow
    var flowCol = res.ok ? "var(--good)" : "var(--bad)";
    s += '<path d="M164,102 L204,102" stroke="' + flowCol + '" stroke-width="3.2" stroke-linecap="round"/>';
    s += '<polygon points="212,102 200,95 200,109" fill="' + flowCol + '"/>';
    if (!res.ok) {
      s += '<circle cx="184" cy="102" r="10" fill="var(--bad)" stroke="var(--surface)" stroke-width="1.4"/>';
      s += '<path d="M180,98 L188,106 M188,98 L180,106" stroke="var(--surface)" stroke-width="2" stroke-linecap="round"/>';
    }

    // Right box: Recipient bloodstream
    s += '<rect x="218" y="8" width="194" height="190" rx="5" fill="' + (res.ok ? "var(--good-soft)" : "var(--bad-soft)") + '" stroke="' + flowCol + '" stroke-width="1.8"/>';
    s += '<text x="315" y="27" text-anchor="middle" style="font-weight:700">' + esc(t(T.svgRecip)) + "</text>";
    s += '<text x="315" y="45" text-anchor="middle" style="font-weight:800;font-size:14px;fill:var(--accent-ink)">' + esc(t(T.svgType)) + " " + recip + "</text>";

    if (res.ok) {
      // RBCs float freely
      s += rbcWithAntigens(274, 96, 17, d.hasA, d.hasB, false);
      s += rbcWithAntigens(354, 126, 17, d.hasA, d.hasB, false);
      if (r.antiA) {
        s += aboAntibody(248, 134, "A", 35);
        s += aboAntibody(376, 82, "A", -140);
      }
      if (r.antiB) {
        s += aboAntibody(322, 82, "B", 160);
        s += aboAntibody(298, 142, "B", -30);
      }
      if (!r.antiA && !r.antiB) {
        s += '<text x="315" y="164" text-anchor="middle" style="fill:var(--good);font-size:12px">' + esc(t(T.svgNoAb)) + "</text>";
      }
      s += '<text x="315" y="184" text-anchor="middle" style="font-weight:700;fill:var(--good);font-size:12px">✓ ' + esc(t(T.svgSafeFlow)) + "</text>";
    } else {
      // Clumped / agglutinated cluster + cross-linking antibodies
      s += rbcWithAntigens(294, 102, 17, d.hasA, d.hasB, true);
      s += rbcWithAntigens(330, 104, 17, d.hasA, d.hasB, true);
      s += rbcWithAntigens(312, 134, 17, d.hasA, d.hasB, true);
      if (res.clashA) {
        s += aboAntibody(312, 82, "A", 180);
        s += aboAntibody(280, 124, "A", 45);
      }
      if (res.clashB) {
        s += aboAntibody(344, 124, "B", -45);
        s += aboAntibody(312, 152, "B", 0);
      }
      s += '<text x="315" y="184" text-anchor="middle" style="font-weight:700;fill:var(--bad);font-size:12px">! ' + esc(t(T.svgClump)) + "</text>";
    }

    // Bottom key strip
    s += '<rect x="8" y="206" width="404" height="60" rx="5" fill="var(--surface)" stroke="var(--line)" stroke-width="1.2"/>';
    s += antigenTri(34, 226, 0, "var(--bad)");
    s += '<text x="48" y="230" style="font-weight:700">' + esc(t(T.svgAgA)) + "</text>";
    s += aboAntibody(138, 228, "A", 0);
    s += '<text x="154" y="230" style="font-weight:700;fill:var(--bad)">' + esc(t(T.svgAntiA)) + "</text>";

    s += '<circle cx="34" cy="249" r="4.5" fill="var(--warn)" stroke="var(--surface)" stroke-width="0.9"/>';
    s += '<text x="48" y="253" style="font-weight:700">' + esc(t(T.svgAgB)) + "</text>";
    s += aboAntibody(138, 250, "B", 0);
    s += '<text x="154" y="253" style="font-weight:700;fill:var(--warn)">' + esc(t(T.svgAntiB)) + "</text>";

    var recAbTxt = (!r.antiA && !r.antiB) ? t(T.svgNoAb) : (r.antiA && r.antiB ? (t(T.svgAntiA) + " + " + t(T.svgAntiB)) : (r.antiA ? t(T.svgAntiA) : t(T.svgAntiB)));
    s += '<line x1="214" y1="214" x2="214" y2="258" stroke="var(--line)" stroke-width="1.2"/>';
    s += '<text x="226" y="230" style="fill:var(--muted);font-size:12px">' + esc(t(T.svgPlasmaAb)) + " (" + recip + "):</text>";
    s += '<text x="226" y="251" style="font-weight:700">' + esc(recAbTxt) + "</text>";
    return s;
  }

  /* ========================== Herd Immunity Simulation & SVG ========================== */
  // States: 0 = Susceptible, 1 = Vaccinated (Immune), 2 = Infected, 3 = Recovered
  function createSim(vaccPct, r0, seed) {
    var s = (seed >>> 0) || 2028;
    function rnd() {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    }
    var N = 100;
    var grid = new Array(N);
    var idxs = [];
    for (var i = 0; i < N; i++) {
      grid[i] = 0;
      idxs.push(i);
    }
    for (var k = N - 1; k > 0; k--) {
      var j = Math.floor(rnd() * (k + 1));
      var tmp = idxs[k]; idxs[k] = idxs[j]; idxs[j] = tmp;
    }
    var nVacc = clamp(Math.round(vaccPct), 0, 95);
    for (var v = 0; v < nVacc; v++) grid[idxs[v]] = 1;

    return {
      grid: grid,
      wave: 0,
      r0: r0,
      vaccPct: nVacc,
      edges: [],
      seeded: false,
      ended: false,
      rnd: rnd,
      seedCell: -1
    };
  }

  function seedPathogen(sim) {
    var best = -1, bd = 1e9;
    var rSeed = sim.rnd();
    // Pick a susceptible cell near the center on first seed, or random susceptible if re-seeding
    var candidates = [];
    for (var i = 0; i < 100; i++) {
      if (sim.grid[i] === 0) {
        var r = (i / 10) | 0, c = i % 10;
        var d = (r - 4.5) * (r - 4.5) + (c - 4.5) * (c - 4.5);
        candidates.push({ i: i, d: d });
        if (d < bd) { bd = d; best = i; }
      }
    }
    if (best < 0) return false;
    var chosen = !sim.seeded ? best : candidates[Math.floor(rSeed * candidates.length)].i;
    sim.grid[chosen] = 2;
    sim.seedCell = chosen;
    sim.seeded = true;
    sim.ended = false;
    sim.edges = [];
    return true;
  }

  function stepSim(sim) {
    if (!sim.seeded) {
      seedPathogen(sim);
      return true;
    }
    var newInfected = [];
    var newEdges = [];
    var infectedNow = [];
    for (var i = 0; i < 100; i++) {
      if (sim.grid[i] === 2) infectedNow.push(i);
    }
    if (!infectedNow.length) {
      sim.ended = true;
      sim.edges = [];
      return false;
    }
    var rModel = sim.r0 * 1.18;
    var taken = {};
    for (var idx = 0; idx < infectedNow.length; idx++) {
      var cell = infectedNow[idx];
      var r = (cell / 10) | 0, c = cell % 10;
      var nbrs = [];
      for (var dr = -1; dr <= 1; dr++) {
        for (var dc = -1; dc <= 1; dc++) {
          if (!dr && !dc) continue;
          var nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < 10 && nc >= 0 && nc < 10) nbrs.push(nr * 10 + nc);
        }
      }
      var extra = 3;
      var totalC = nbrs.length + extra;
      var pL = Math.min(0.95, (rModel * 1.15) / totalC);
      var pC = Math.min(0.95, Math.max(0.05, (rModel - nbrs.length * pL) / extra));

      for (var ni = 0; ni < nbrs.length; ni++) {
        var nb = nbrs[ni];
        if (sim.grid[nb] === 0 && !taken[nb] && sim.rnd() < pL) {
          taken[nb] = true;
          newInfected.push(nb);
          newEdges.push([cell, nb]);
        }
      }
      for (var k = 0; k < extra; k++) {
        var rc = Math.floor(sim.rnd() * 100);
        if (rc !== cell && sim.grid[rc] === 0 && !taken[rc] && sim.rnd() < pC) {
          taken[rc] = true;
          newInfected.push(rc);
          newEdges.push([cell, rc]);
        }
      }
      sim.grid[cell] = 3;
    }

    // Prevent Wave 0 single-seed fluke extinction when R_eff >= 1.15
    if (sim.wave === 0 && newInfected.length === 0 && sim.r0 * (1 - sim.vaccPct / 100) >= 1.15 && sim.seedCell >= 0) {
      var sr = (sim.seedCell / 10) | 0, sc = sim.seedCell % 10;
      for (var ddr = -1; ddr <= 1 && !newInfected.length; ddr++) {
        for (var ddc = -1; ddc <= 1; ddc++) {
          var nnr = sr + ddr, nnc = sc + ddc;
          if (nnr >= 0 && nnr < 10 && nnc >= 0 && nnc < 10) {
            var ncell = nnr * 10 + nnc;
            if (sim.grid[ncell] === 0) {
              newInfected.push(ncell);
              newEdges.push([sim.seedCell, ncell]);
              break;
            }
          }
        }
      }
    }

    for (var m = 0; m < newInfected.length; m++) {
      sim.grid[newInfected[m]] = 2;
    }
    sim.wave += 1;
    sim.edges = newEdges;
    sim.ended = newInfected.length === 0;
    return true;
  }

  function simCounts(sim) {
    var s = 0, v = 0, inf = 0, rec = 0;
    for (var i = 0; i < 100; i++) {
      var st = sim.grid[i];
      if (st === 0) s++;
      else if (st === 1) v++;
      else if (st === 2) inf++;
      else rec++;
    }
    var unv = 100 - v;
    var protPct = unv > 0 ? Math.round((s / unv) * 100) : 100;
    return { s: s, v: v, inf: inf, rec: rec, unv: unv, protPct: protPct };
  }

  function drawHerdSvg(sim, t) {
    var cnt = simCounts(sim);
    var hit = sim.r0 <= 3 ? 60 : 80;
    var above = sim.vaccPct >= hit;
    var close = !above && sim.vaccPct >= hit - 10;
    var meterCol = above ? "var(--good)" : (close ? "var(--warn)" : "var(--bad)");
    var s = "";

    // Header
    s += '<text x="14" y="20" style="font-weight:700">' + esc(t(T.svgPopTitle)) + "</text>";
    s += '<text x="280" y="20" text-anchor="end" style="font-weight:700;fill:var(--accent-ink)">' + esc(fmt(t(T.svgWave), { w: sim.wave })) + "</text>";

    // 10x10 Grid box
    s += '<rect x="10" y="28" width="274" height="274" rx="5" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.2"/>';

    function cxOf(idx) { return 14 + (idx % 10) * 27 + 12; }
    function cyOf(idx) { return 32 + ((idx / 10) | 0) * 27 + 12; }

    for (var i = 0; i < 100; i++) {
      var col = i % 10, row = (i / 10) | 0;
      var x = 14 + col * 27, y = 32 + row * 27;
      var st = sim.grid[i];
      if (st === 0) {
        // Susceptible
        s += '<rect x="' + x + '" y="' + y + '" width="23" height="23" rx="4" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.2"/>';
        s += '<circle cx="' + (x + 11.5) + '" cy="' + (y + 11.5) + '" r="4.2" fill="none" stroke="var(--muted)" stroke-width="1.4"/>';
      } else if (st === 1) {
        // Vaccinated / Immune
        s += '<rect x="' + x + '" y="' + y + '" width="23" height="23" rx="4" fill="var(--theme-c-soft)" stroke="var(--theme-c)" stroke-width="1.4"/>';
        s += '<path d="M' + (x + 6.5) + " " + (y + 12) + " l3.5,3.5 l6.5,-7" + '" fill="none" stroke="var(--theme-c)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
      } else if (st === 2) {
        // Infected
        s += '<rect x="' + x + '" y="' + y + '" width="23" height="23" rx="4" fill="var(--bad)" stroke="var(--bad)" stroke-width="1.5"/>';
        s += '<circle class="ir-pulse" cx="' + (x + 11.5) + '" cy="' + (y + 11.5) + '" r="5.5" fill="var(--surface)"/>';
        s += '<circle cx="' + (x + 11.5) + '" cy="' + (y + 11.5) + '" r="2.2" fill="var(--bad)"/>';
      } else {
        // Recovered
        s += '<rect x="' + x + '" y="' + y + '" width="23" height="23" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.4"/>';
        s += '<circle cx="' + (x + 11.5) + '" cy="' + (y + 11.5) + '" r="4.3" fill="var(--accent)"/>';
      }
    }

    // Transmission links for latest wave
    for (var e = 0; e < sim.edges.length; e++) {
      var a = sim.edges[e][0], b = sim.edges[e][1];
      s += '<line x1="' + f1(cxOf(a)) + '" y1="' + f1(cyOf(a)) + '" x2="' + f1(cxOf(b)) + '" y2="' + f1(cyOf(b)) + '" stroke="var(--bad)" stroke-width="1.7" stroke-opacity="0.72" stroke-linecap="round"/>';
    }

    // Right panel inside SVG: Herd Immunity Threshold Meter + Live Breakdown
    s += '<rect x="294" y="28" width="118" height="274" rx="5" fill="var(--surface)" stroke="var(--line)" stroke-width="1.2"/>';
    s += '<text x="353" y="45" text-anchor="middle" style="font-weight:700;font-size:12px">' + esc(t(T.svgVacc)) + ": " + sim.vaccPct + "%</text>";

    var bx = 326, by = 56, bw = 54, bh = 116;
    s += '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" rx="3" fill="var(--surface-2)" stroke="var(--line-strong)" stroke-width="1.2"/>';
    var fillH = (sim.vaccPct / 100) * bh;
    if (fillH > 0) {
      s += '<rect x="' + bx + '" y="' + f1(by + bh - fillH) + '" width="' + bw + '" height="' + f1(fillH) + '" rx="2" fill="' + meterCol + '" fill-opacity="0.82"/>';
    }
    var hitY = by + bh - (hit / 100) * bh;
    s += '<line x1="' + (bx - 8) + '" y1="' + f1(hitY) + '" x2="' + (bx + bw + 8) + '" y2="' + f1(hitY) + '" stroke="var(--ink)" stroke-width="2" stroke-dasharray="4 3"/>';
    s += '<text x="353" y="' + f1(hitY - 5) + '" text-anchor="middle" style="font-weight:800;font-size:11.5px;paint-order:stroke;stroke:var(--surface);stroke-width:3px">' + esc(t(T.svgHit)) + " " + hit + "%</text>";

    // Compact live breakdown bars below
    var bars = [
      { lbl: t(T.legImm).split(" ")[0], n: cnt.v, col: "var(--theme-c)" },
      { lbl: t(T.legSus).split(" ")[0], n: cnt.s, col: "var(--muted)" },
      { lbl: t(T.legInf).split(" ")[0], n: cnt.inf, col: "var(--bad)" },
      { lbl: t(T.legRec).split(" ")[0], n: cnt.rec, col: "var(--accent)" }
    ];
    bars.forEach(function (b, k) {
      var y0 = 192 + k * 27;
      s += '<text x="302" y="' + y0 + '" style="font-size:11.5px;font-weight:700">' + esc(b.lbl) + "</text>";
      s += '<text x="404" y="' + y0 + '" text-anchor="end" style="font-size:11.5px;font-weight:700">' + b.n + "%</text>";
      s += '<rect x="302" y="' + (y0 + 4) + '" width="102" height="7" rx="3" fill="var(--surface-2)"/>';
      if (b.n > 0) {
        s += '<rect x="302" y="' + (y0 + 4) + '" width="' + f1((b.n / 100) * 102) + '" height="7" rx="3" fill="' + b.col + '"/>';
      }
    });

    return s;
  }

  /* ========================== Main Mount ========================== */
  function mount(el, ctx) {
    ensureCss();
    if (el.classList) el.classList.add("w-immune-response");
    else if (String(el.className || "").indexOf("w-immune-response") < 0) el.className = (el.className ? el.className + " " : "") + "w-immune-response";

    var t = (ctx && typeof ctx.t === "function") ? ctx.t : function (o) { return (o && (o.en || o)) || ""; };
    var opt = (ctx && ctx.options) || {};
    var uid = "ir" + Math.random().toString(36).slice(2, 7);

    var noMotion = reducedMotion();
    var tab = (typeof opt.tab === "number" && !isNaN(opt.tab)) ? clamp(Math.round(opt.tab), 0, 1) : 0;
    var mode0 = (opt.mode === "abo") ? "abo" : "clonal";
    var clonalStage = 0; // 0..4
    var clonalPlaying = false;
    var donor = "A", recip = "B";

    // Tab 1 herd immunity state
    var vaccPct = 40;
    var r0 = 2.5;
    var simRunCounter = 1;
    var sim = createSim(vaccPct, r0, 2028);
    seedPathogen(sim);
    var simPlaying = false;

    // Lifecycle & animation loop
    var dead = false, vis = true, raf = 0, lastTs = 0, accTime = 0, io = null;
    var rAF = (typeof window !== "undefined" && typeof window.requestAnimationFrame === "function")
      ? window.requestAnimationFrame.bind(window)
      : function (fn) { return setTimeout(function () { fn(Date.now()); }, 16); };
    var cAF = (typeof window !== "undefined" && typeof window.cancelAnimationFrame === "function")
      ? window.cancelAnimationFrame.bind(window)
      : clearTimeout;

    el.innerHTML = "";
    var wl = document.createElement("div"); wl.className = "wl"; el.appendChild(wl);

    // Tablist
    var tabs = document.createElement("div");
    tabs.className = "wl-tabs";
    tabs.setAttribute("role", "tablist");
    tabs.setAttribute("aria-label", t(T.tabsAria));
    wl.appendChild(tabs);

    var tabBtns = [T.tab0, T.tab1].map(function (lbl, idx) {
      var b = document.createElement("button");
      b.type = "button";
      b.id = uid + "-t" + idx;
      b.setAttribute("role", "tab");
      b.setAttribute("aria-controls", uid + "-panel");
      b.textContent = t(lbl);
      b.addEventListener("click", function () { setTab(idx); });
      tabs.appendChild(b);
      return b;
    });

    function onTabKey(e) {
      var nxt = -1;
      if (e.key === "ArrowRight") nxt = (tab + 1) % 2;
      else if (e.key === "ArrowLeft") nxt = (tab + 1) % 2;
      else if (e.key === "Home") nxt = 0;
      else if (e.key === "End") nxt = 1;
      if (nxt >= 0) {
        e.preventDefault();
        setTab(nxt);
        tabBtns[nxt].focus();
      }
    }
    tabs.addEventListener("keydown", onTabKey);

    // Stage + Panel
    var stageEl = document.createElement("div");
    stageEl.className = "wl-stage";
    stageEl.id = uid + "-panel";
    stageEl.setAttribute("role", "tabpanel");
    wl.appendChild(stageEl);

    var panelEl = document.createElement("div");
    panelEl.className = "wl-panel";
    wl.appendChild(panelEl);

    var svgEl = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svgEl.setAttribute("role", "img");
    stageEl.appendChild(svgEl);

    var legendEl = document.createElement("ul");
    legendEl.className = "wl-legend";
    stageEl.appendChild(legendEl);

    function makeLegend(items) {
      legendEl.innerHTML = items.map(function (it) {
        var extra = it.round ? " ir-sw-round" : "";
        return '<li><i class="' + extra.trim() + '" style="background:' + it.bg + ';border-color:' + it.bd + '"></i><span>' + esc(t(it.lbl)) + "</span></li>";
      }).join("");
    }

    function mkBtn(label, cls, fn) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "ir-btn" + (cls ? " " + cls : "");
      b.textContent = label;
      b.addEventListener("click", fn);
      return b;
    }

    // References to dynamic elements inside panel
    var ui = {};

    function stopTimers() {
      if (raf) { cAF(raf); raf = 0; }
      lastTs = 0;
      accTime = 0;
    }

    function kick() {
      if (dead || !vis) return;
      var active = (tab === 0 && mode0 === "clonal" && clonalPlaying) || (tab === 1 && simPlaying);
      if (active && !raf) {
        lastTs = 0;
        raf = rAF(tick);
      }
    }

    function tick(ts) {
      raf = 0;
      if (dead || !vis) return;
      var dt = lastTs ? Math.min(0.1, Math.max(0, (ts - lastTs) / 1000)) : 0;
      lastTs = ts;
      accTime += dt;

      if (tab === 0 && mode0 === "clonal" && clonalPlaying) {
        if (accTime >= 2.2) {
          accTime = 0;
          if (clonalStage < 4) {
            clonalStage += 1;
          } else {
            clonalPlaying = false;
          }
          renderView();
        }
        if (clonalPlaying) raf = rAF(tick);
      } else if (tab === 1 && simPlaying) {
        var stepInterval = noMotion ? 0.55 : 0.45;
        if (accTime >= stepInterval) {
          accTime = 0;
          stepSim(sim);
          if (sim.ended) simPlaying = false;
          renderView();
        }
        if (simPlaying) raf = rAF(tick);
      }
    }

    function buildPanel() {
      panelEl.innerHTML = "";
      ui = {};
      if (tab === 0) {
        // Sub-mode toggle
        var seg = document.createElement("div");
        seg.className = "ir-seg";
        seg.setAttribute("role", "group");
        seg.setAttribute("aria-label", t(T.modesAria));
        var bCl = mkBtn(t(T.modeClonal), "", function () {
          if (mode0 !== "clonal") { mode0 = "clonal"; clonalPlaying = false; stopTimers(); buildPanel(); renderView(); }
        });
        var bAb = mkBtn(t(T.modeAbo), "", function () {
          if (mode0 !== "abo") { mode0 = "abo"; clonalPlaying = false; stopTimers(); buildPanel(); renderView(); }
        });
        seg.appendChild(bCl); seg.appendChild(bAb);
        panelEl.appendChild(seg);
        ui.bCl = bCl; ui.bAb = bAb;

        if (mode0 === "clonal") {
          var stRow = document.createElement("div");
          stRow.className = "ir-stages";
          ui.stageBtns = [0, 1, 2, 3, 4].map(function (i) {
            var b = mkBtn(String(i + 1), "", function () {
              clonalPlaying = false; stopTimers(); clonalStage = i; renderView();
            });
            b.setAttribute("aria-label", t(T.stages[i].short));
            stRow.appendChild(b);
            return b;
          });
          panelEl.appendChild(stRow);

          var navRow = document.createElement("div");
          navRow.className = "ir-row";
          ui.bPrev = mkBtn("← " + t(T.prev), "", function () {
            clonalPlaying = false; stopTimers(); if (clonalStage > 0) { clonalStage -= 1; renderView(); }
          });
          ui.bNext = mkBtn(t(T.next) + " →", "ir-btn--prim", function () {
            clonalPlaying = false; stopTimers(); if (clonalStage < 4) { clonalStage += 1; renderView(); }
          });
          ui.bPlayCl = mkBtn("▶ " + t(T.play), "", function () {
            if (clonalPlaying) {
              clonalPlaying = false; stopTimers(); renderView();
            } else {
              if (clonalStage >= 4) clonalStage = 0;
              clonalPlaying = true; accTime = 0; renderView(); kick();
            }
          });
          navRow.appendChild(ui.bPrev); navRow.appendChild(ui.bNext); navRow.appendChild(ui.bPlayCl);
          panelEl.appendChild(navRow);

          ui.msg = document.createElement("div");
          ui.msg.className = "ir-card";
          ui.msg.setAttribute("aria-live", "polite");
          panelEl.appendChild(ui.msg);

          var ex0 = document.createElement("p");
          ex0.className = "wl-exam";
          ex0.innerHTML = "<strong>" + esc(t(T.examLbl)) + ":</strong> " + esc(t(T.examClonal));
          panelEl.appendChild(ex0);

          var det0 = document.createElement("details");
          det0.innerHTML = "<summary>" + esc(t(T.moreLbl)) + "</summary><p>" + t(T.moreClonal) + "</p>";
          panelEl.appendChild(det0);
        } else {
          // ABO Checker controls
          var dLbl = document.createElement("div");
          dLbl.className = "ir-group-lbl";
          dLbl.id = uid + "-dlbl";
          dLbl.textContent = t(T.donorLbl);
          panelEl.appendChild(dLbl);

          var dGrid = document.createElement("div");
          dGrid.className = "ir-blood-grid";
          dGrid.setAttribute("role", "group");
          dGrid.setAttribute("aria-labelledby", dLbl.id);
          ui.donorBtns = {};
          ABO_TYPES.forEach(function (tp) {
            var b = mkBtn(tp, "", function () { donor = tp; renderView(); });
            dGrid.appendChild(b);
            ui.donorBtns[tp] = b;
          });
          panelEl.appendChild(dGrid);

          var rLbl = document.createElement("div");
          rLbl.className = "ir-group-lbl";
          rLbl.id = uid + "-rlbl";
          rLbl.textContent = t(T.recipLbl);
          panelEl.appendChild(rLbl);

          var rGrid = document.createElement("div");
          rGrid.className = "ir-blood-grid";
          rGrid.setAttribute("role", "group");
          rGrid.setAttribute("aria-labelledby", rLbl.id);
          ui.recipBtns = {};
          ABO_TYPES.forEach(function (tp) {
            var b = mkBtn(tp, "", function () { recip = tp; renderView(); });
            rGrid.appendChild(b);
            ui.recipBtns[tp] = b;
          });
          panelEl.appendChild(rGrid);

          ui.diag = document.createElement("div");
          ui.diag.className = "ir-card";
          ui.diag.setAttribute("aria-live", "polite");
          panelEl.appendChild(ui.diag);

          var exAbo = document.createElement("p");
          exAbo.className = "wl-exam";
          exAbo.innerHTML = "<strong>" + esc(t(T.examLbl)) + ":</strong> " + esc(t(T.examAbo));
          panelEl.appendChild(exAbo);

          var detAbo = document.createElement("details");
          var tblRows = ABO_TYPES.map(function (dn) {
            return "<tr><th>" + dn + "</th>" + ABO_TYPES.map(function (rc) {
              var ok = checkAbo(dn, rc).ok;
              return '<td class="' + (ok ? "ok" : "no") + '">' + (ok ? "✓" : "✕") + "</td>";
            }).join("") + "</tr>";
          }).join("");
          detAbo.innerHTML = "<summary>" + esc(t(T.moreLbl)) + "</summary><div>" +
            "<p>" + esc(t(T.moreAboNote)) + "</p>" +
            '<p class="ir-group-lbl">' + esc(t(T.moreAboTitle)) + "</p>" +
            '<table class="ir-tbl"><thead><tr><th></th>' + ABO_TYPES.map(function (rc) { return "<th>" + rc + "</th>"; }).join("") + "</tr></thead><tbody>" + tblRows + "</tbody></table>" +
            "</div>";
          panelEl.appendChild(detAbo);
        }
      } else {
        // Tab 1: Herd immunity controls
        var slWrap = document.createElement("div");
        var slLbl = document.createElement("label");
        slLbl.className = "ir-lbl";
        slLbl.setAttribute("for", uid + "-vacc");
        var slTxt = document.createElement("span"); slTxt.textContent = t(T.vaccSlider);
        var slVal = document.createElement("span"); slLbl.appendChild(slTxt); slLbl.appendChild(slVal);
        var sl = document.createElement("input");
        sl.type = "range"; sl.id = uid + "-vacc"; sl.min = "0"; sl.max = "95"; sl.step = "5"; sl.value = String(vaccPct);
        sl.addEventListener("input", function () {
          vaccPct = +sl.value;
          simPlaying = false; stopTimers();
          simRunCounter += 1;
          sim = createSim(vaccPct, r0, 2028 + simRunCounter * 37);
          seedPathogen(sim);
          renderView();
        });
        slWrap.appendChild(slLbl); slWrap.appendChild(sl);
        panelEl.appendChild(slWrap);
        ui.slVal = slVal; ui.sl = sl;

        var rLbl1 = document.createElement("div");
        rLbl1.className = "ir-group-lbl";
        rLbl1.textContent = t(T.r0Lbl);
        panelEl.appendChild(rLbl1);

        var rSeg = document.createElement("div");
        rSeg.className = "ir-seg";
        rSeg.setAttribute("role", "group");
        rSeg.setAttribute("aria-label", t(T.r0Lbl));
        ui.bRMod = mkBtn(t(T.r0Mod), "", function () {
          if (r0 !== 2.5) {
            r0 = 2.5; simPlaying = false; stopTimers();
            simRunCounter += 1;
            sim = createSim(vaccPct, r0, 2028 + simRunCounter * 37);
            seedPathogen(sim);
            renderView();
          }
        });
        ui.bRHigh = mkBtn(t(T.r0High), "", function () {
          if (r0 !== 5) {
            r0 = 5; simPlaying = false; stopTimers();
            simRunCounter += 1;
            sim = createSim(vaccPct, r0, 2028 + simRunCounter * 37);
            seedPathogen(sim);
            renderView();
          }
        });
        rSeg.appendChild(ui.bRMod); rSeg.appendChild(ui.bRHigh);
        panelEl.appendChild(rSeg);

        ui.hitPill = document.createElement("div");
        ui.hitPill.className = "ir-hit-pill";
        panelEl.appendChild(ui.hitPill);

        var simRow = document.createElement("div");
        simRow.className = "ir-sim-btns";
        ui.bIntro = mkBtn(t(T.introduce), "ir-btn--prim", function () {
          simPlaying = false; stopTimers();
          if (!sim.seeded || sim.ended) {
            if (sim.ended) {
              simRunCounter += 1;
              sim = createSim(vaccPct, r0, 2028 + simRunCounter * 37);
            }
            seedPathogen(sim);
          } else {
            seedPathogen(sim);
          }
          renderView();
        });
        ui.bPlaySim = mkBtn("▶ " + t(T.play), "", function () {
          if (simPlaying) {
            simPlaying = false; stopTimers(); renderView();
          } else {
            if (!sim.seeded || sim.ended) {
              if (sim.ended) {
                simRunCounter += 1;
                sim = createSim(vaccPct, r0, 2028 + simRunCounter * 37);
              }
              seedPathogen(sim);
            }
            simPlaying = true; accTime = 0; renderView(); kick();
          }
        });
        ui.bStepSim = mkBtn(t(T.stepBtn), "", function () {
          simPlaying = false; stopTimers();
          if (sim.ended) {
            simRunCounter += 1;
            sim = createSim(vaccPct, r0, 2028 + simRunCounter * 37);
            seedPathogen(sim);
          } else {
            stepSim(sim);
          }
          renderView();
        });
        ui.bResetSim = mkBtn(t(T.reset), "", function () {
          simPlaying = false; stopTimers();
          simRunCounter += 1;
          sim = createSim(vaccPct, r0, 2028 + simRunCounter * 37);
          renderView();
        });
        simRow.appendChild(ui.bIntro);
        simRow.appendChild(ui.bPlaySim);
        simRow.appendChild(ui.bStepSim);
        simRow.appendChild(ui.bResetSim);
        panelEl.appendChild(simRow);

        var stats = document.createElement("div");
        stats.className = "ir-stats";
        function mkStat(cls, lbl) {
          var d = document.createElement("div");
          d.className = "ir-stat " + cls;
          var sp = document.createElement("span"); sp.textContent = lbl;
          var b = document.createElement("b");
          d.appendChild(sp); d.appendChild(b);
          stats.appendChild(d);
          return b;
        }
        ui.stInf = mkStat("bad", t(T.statInf));
        ui.stProt = mkStat("good", t(T.statProt));
        ui.stImm = mkStat("themec", t(T.statImm));
        ui.stRec = mkStat("acc", t(T.statRec));
        panelEl.appendChild(stats);

        ui.herdMsg = document.createElement("div");
        ui.herdMsg.className = "ir-card";
        ui.herdMsg.setAttribute("aria-live", "polite");
        panelEl.appendChild(ui.herdMsg);

        var ex1 = document.createElement("p");
        ex1.className = "wl-exam";
        ex1.innerHTML = "<strong>" + esc(t(T.examLbl)) + ":</strong> " + esc(t(T.examHerd));
        panelEl.appendChild(ex1);

        var det1 = document.createElement("details");
        det1.innerHTML = "<summary>" + esc(t(T.moreLbl)) + "</summary><p>" + esc(t(T.moreHerd)) + "</p>";
        panelEl.appendChild(det1);
      }
    }

    function renderView() {
      if (dead) return;
      tabBtns.forEach(function (b, idx) {
        var on = idx === tab;
        b.setAttribute("aria-selected", String(on));
        b.setAttribute("tabindex", on ? "0" : "-1");
      });
      stageEl.setAttribute("aria-labelledby", tabBtns[tab].id);

      if (tab === 0) {
        ui.bCl.setAttribute("aria-pressed", String(mode0 === "clonal"));
        ui.bAb.setAttribute("aria-pressed", String(mode0 === "abo"));
        if (mode0 === "clonal") {
          svgEl.setAttribute("viewBox", "0 0 420 315");
          svgEl.setAttribute("aria-label", t(T.clonalAria));
          svgEl.innerHTML = drawClonalSvg(clonalStage, t);
          makeLegend([
            { bg: "var(--bad-soft)", bd: "var(--bad)", lbl: T.svgAntigen },
            { bg: "var(--theme-c-soft)", bd: "var(--theme-c)", lbl: T.svgPhagocyte },
            { bg: "var(--warn-soft)", bd: "var(--warn)", lbl: T.svgHelperT },
            { bg: "var(--accent-soft)", bd: "var(--accent)", lbl: T.svgBcell },
            { bg: "var(--ahl-soft)", bd: "var(--ahl)", lbl: T.svgMemory }
          ]);
          ui.stageBtns.forEach(function (b, idx) {
            b.setAttribute("aria-pressed", String(idx === clonalStage));
          });
          ui.bPrev.disabled = clonalStage === 0;
          ui.bNext.disabled = clonalStage === 4;
          ui.bPlayCl.textContent = (clonalPlaying ? "⏸ " + t(T.pause) : "▶ " + t(T.play));
          ui.bPlayCl.setAttribute("aria-pressed", String(clonalPlaying));
          ui.msg.innerHTML = t(T.stages[clonalStage].info);
        } else {
          svgEl.setAttribute("viewBox", "0 0 420 275");
          svgEl.setAttribute("aria-label", t(T.aboAria));
          svgEl.innerHTML = drawAboSvg(donor, recip, t);
          makeLegend([
            { bg: "var(--bad)", bd: "var(--bad)", lbl: T.svgAgA },
            { bg: "var(--warn)", bd: "var(--warn)", lbl: T.svgAgB, round: true },
            { bg: "var(--good-soft)", bd: "var(--good)", lbl: T.verdictOk },
            { bg: "var(--bad-soft)", bd: "var(--bad)", lbl: T.svgClump }
          ]);
          ABO_TYPES.forEach(function (tp) {
            ui.donorBtns[tp].setAttribute("aria-pressed", String(tp === donor));
            ui.recipBtns[tp].setAttribute("aria-pressed", String(tp === recip));
          });
          var res = checkAbo(donor, recip);
          var rInfo = ABO_INFO[recip], dInfo = ABO_INFO[donor];
          var abStr = (!rInfo.antiA && !rInfo.antiB) ? t(T.abNone) : (rInfo.antiA && rInfo.antiB ? t(T.abBoth) : (rInfo.antiA ? t(T.abAntiA) : t(T.abAntiB)));
          var agStr = (dInfo.hasA && dInfo.hasB) ? t(T.agBoth) : (dInfo.hasA ? t(T.agAOnly) : t(T.agBOnly));
          var badAb = (res.clashA && res.clashB) ? t(T.abBoth) : (res.clashA ? t(T.abAntiA) : t(T.abAntiB));
          var reason = res.ok
            ? (recip === "AB" ? fmt(t(T.reasonOkAB), { d: donor }) : (donor === "O" ? fmt(t(T.reasonOkO), { abList: abStr }) : fmt(t(T.reasonOkMatch), { r: recip, d: donor, abList: abStr })))
            : fmt(t(T.reasonBad), { d: donor, r: recip, agList: agStr, badAb: badAb });
          ui.diag.className = "ir-card " + (res.ok ? "ok" : "bad");
          ui.diag.innerHTML = '<strong class="ir-verdict">' + esc(t(res.ok ? T.verdictOk : T.verdictBad)) + "</strong>" + reason;
        }
      } else {
        svgEl.setAttribute("viewBox", "0 0 420 315");
        svgEl.setAttribute("aria-label", t(T.herdAria));
        svgEl.innerHTML = drawHerdSvg(sim, t);
        makeLegend([
          { bg: "var(--surface)", bd: "var(--line-strong)", lbl: T.legSus },
          { bg: "var(--theme-c-soft)", bd: "var(--theme-c)", lbl: T.legImm },
          { bg: "var(--bad)", bd: "var(--bad)", lbl: T.legInf },
          { bg: "var(--accent-soft)", bd: "var(--accent)", lbl: T.legRec }
        ]);

        var cnt = simCounts(sim);
        var hit = r0 <= 3 ? 60 : 80;
        var above = vaccPct >= hit;
        var close = !above && vaccPct >= hit - 10;
        ui.slVal.textContent = vaccPct + "%";
        ui.bRMod.setAttribute("aria-pressed", String(r0 === 2.5));
        ui.bRHigh.setAttribute("aria-pressed", String(r0 === 5));
        ui.hitPill.className = "ir-hit-pill " + (above ? "ok" : (close ? "warn" : "bad"));
        ui.hitPill.textContent = fmt(t(above ? T.hitStatusAbove : T.hitStatusBelow), { hit: hit });

        ui.bPlaySim.textContent = simPlaying ? ("⏸ " + t(T.pause)) : ("▶ " + t(T.play));
        ui.bPlaySim.setAttribute("aria-pressed", String(simPlaying));
        ui.stInf.textContent = cnt.inf + "% (" + cnt.inf + ")";
        ui.stImm.textContent = cnt.v + "% (" + cnt.v + ")";
        ui.stRec.textContent = cnt.rec + "% (" + cnt.rec + ")";
        ui.stProt.textContent = cnt.protPct + "% (" + cnt.s + "/" + cnt.unv + ")";

        // Avoid spamming aria-live on fast frames
        ui.herdMsg.setAttribute("aria-live", simPlaying ? "off" : "polite");
        if (!sim.seeded) {
          ui.herdMsg.className = "ir-card";
          ui.herdMsg.innerHTML = fmt(t(T.herdMsgClean), { v: vaccPct });
        } else if (sim.ended) {
          var doneCls = cnt.protPct >= 75 ? "ok" : (cnt.protPct >= 50 ? "warn" : "bad");
          var doneTmpl = (above && cnt.protPct >= 50) ? T.herdMsgDoneGood : (cnt.protPct >= 50 ? T.herdMsgDoneLucky : T.herdMsgDoneBad);
          ui.herdMsg.className = "ir-card " + doneCls;
          ui.herdMsg.innerHTML = fmt(t(doneTmpl), {
            w: sim.wave, hit: hit, prot: cnt.protPct, sLeft: cnt.s, unv: cnt.unv
          });
        } else if (sim.wave === 0) {
          ui.herdMsg.className = "ir-card";
          ui.herdMsg.innerHTML = fmt(t(T.herdMsgReady), { w: sim.wave, v: vaccPct, hit: hit });
        } else {
          ui.herdMsg.className = "ir-card " + (above ? "ok" : "warn");
          ui.herdMsg.innerHTML = fmt(t(T.herdMsgSpreading), {
            w: sim.wave,
            inf: cnt.inf,
            v: vaccPct,
            hit: hit,
            rel: esc(t(above ? T.relAbove : T.relBelow)),
            chain: esc(t(above ? T.chainBroken : T.chainSpreading))
          });
        }
      }
    }

    function setTab(nextTab) {
      tab = clamp(nextTab, 0, 1);
      clonalPlaying = false;
      simPlaying = false;
      stopTimers();
      buildPanel();
      renderView();
    }

    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(function (entries) {
        if (!entries || !entries.length) return;
        vis = !!entries[0].isIntersecting;
        if (!vis) {
          stopTimers();
        } else {
          kick();
        }
      }, { threshold: 0.05 });
      io.observe(el);
    }

    buildPanel();
    renderView();

    return function cleanup() {
      dead = true;
      clonalPlaying = false;
      simPlaying = false;
      stopTimers();
      if (io) { io.disconnect(); io = null; }
      tabs.removeEventListener("keydown", onTabKey);
    };
  }

  IB.registerWidget("immune-response", {
    title: L("Immunity & herd protection", "免疫応答と集団免疫", "免疫反應與群體免疫", "면역 반응과 집단 면역"),
    mount: mount
  });
})();
