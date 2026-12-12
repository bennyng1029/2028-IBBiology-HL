/* Widget: photosynthesis — IB Biology C1.3 (SL & AHL)
   Tab 0 (SL): Pigments, absorption/action spectra (400–700 nm) & chromatography Rf explorer (C1.3.4–C1.3.6)
   Tab 1 (SL): Limiting factors (light, CO2, temperature) & CO2 enrichment / FACE (C1.3.7–C1.3.8)
   Tab 2 (AHL): Light-dependent photophosphorylation (non-cyclic/cyclic) & Calvin cycle interdependence (C1.3.9–C1.3.19)
*/
(function () {
  "use strict";

  var L = function (en, ja, zh, ko) { return { en: en, ja: ja, zh: zh, ko: ko }; };
  var NS = "http://www.w3.org/2000/svg";
  var STYLE_ID = "w-photosynthesis-css";

  var CSS = [
    ".w-photosynthesis{font-family:var(--font-body);color:var(--ink);min-width:0;text-align:left}",
    ".w-photosynthesis *,.w-photosynthesis *::before,.w-photosynthesis *::after{box-sizing:border-box}",
    ".w-photosynthesis [hidden]{display:none!important}",
    ".w-photosynthesis svg{display:block;width:100%;height:auto;touch-action:manipulation}",
    ".w-photosynthesis svg.ps-drag{touch-action:none;cursor:crosshair}",
    ".w-photosynthesis svg text{font-family:var(--font-body);fill:var(--ink);font-size:13.5px}",
    ".w-photosynthesis svg text.ps-muted{fill:var(--muted)}",
    ".w-photosynthesis svg text.ps-bold{font-weight:700}",
    ".w-photosynthesis svg text.ps-mono{font-family:var(--font-mono);font-size:12.5px}",
    "@media(max-width:639px){.w-photosynthesis svg text{font-size:15px}.w-photosynthesis svg text.ps-mono{font-size:13.5px}}",
    ".w-photosynthesis .wl-tabs button[role=tab]{display:inline-flex;align-items:center;gap:0.35rem;min-height:40px}",
    ".w-photosynthesis .ps-ahl{display:inline-block;padding:0.08rem 0.4rem;border-radius:var(--radius);background:var(--ahl);color:var(--ahl-ink);font-family:var(--font-mono);font-size:0.68rem;font-weight:700;letter-spacing:0.05em;line-height:1.3}",
    ".w-photosynthesis .ps-row{display:flex;flex-wrap:wrap;gap:0.35rem;align-items:center}",
    ".w-photosynthesis .ps-seg{display:grid;grid-template-columns:1fr 1fr;gap:0.35rem}",
    ".w-photosynthesis .ps-btn{font:inherit;font-size:0.86rem;font-weight:700;min-height:40px;min-width:40px;padding:0.35rem 0.65rem;border:1.5px solid var(--line-strong);border-radius:var(--radius);background:var(--surface);color:var(--ink);cursor:pointer;line-height:1.2;display:inline-flex;align-items:center;justify-content:center;gap:0.35rem}",
    ".w-photosynthesis .ps-btn:hover:not(:disabled){background:var(--surface-2);border-color:var(--ink-2)}",
    ".w-photosynthesis .ps-btn[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}",
    ".w-photosynthesis .ps-btn[data-tone=good][aria-pressed=true]{background:var(--good);border-color:var(--good);color:var(--on-accent)}",
    ".w-photosynthesis .ps-btn[data-tone=bad][aria-pressed=true]{background:var(--bad);border-color:var(--bad);color:var(--on-accent)}",
    ".w-photosynthesis .ps-btn[data-tone=c][aria-pressed=true]{background:var(--theme-c);border-color:var(--theme-c);color:var(--on-accent)}",
    ".w-photosynthesis .ps-btn:disabled{opacity:0.45;cursor:default}",
    ".w-photosynthesis .ps-btn:focus-visible,.w-photosynthesis input:focus-visible,.w-photosynthesis [tabindex]:focus-visible,.w-photosynthesis .wl-tabs button:focus-visible{outline:3px solid var(--accent);outline-offset:2px}",
    ".w-photosynthesis .ps-chip{flex:1 1 auto;font-size:0.8rem;padding:0.25rem 0.5rem}",
    ".w-photosynthesis .ps-checks{display:grid;grid-template-columns:repeat(auto-fit,minmax(9.5rem,1fr));gap:0.35rem}",
    ".w-photosynthesis .ps-chk{display:flex;align-items:center;gap:0.45rem;min-height:40px;padding:0.3rem 0.55rem;border:1.5px solid var(--line-strong);border-radius:var(--radius);background:var(--surface);font-size:0.84rem;font-weight:600;cursor:pointer;line-height:1.2}",
    ".w-photosynthesis .ps-chk:hover{background:var(--surface-2)}",
    ".w-photosynthesis .ps-chk input{width:1.15rem;height:1.15rem;min-height:0;margin:0;accent-color:var(--accent);flex:none}",
    ".w-photosynthesis .ps-sw{display:inline-block;width:1.25rem;height:0;border-top-width:3px;flex:none}",
    ".w-photosynthesis .ps-dot{display:inline-block;width:0.75rem;height:0.75rem;border-radius:50%;border:1px solid var(--ink-2);flex:none}",
    ".w-photosynthesis .ps-sl{display:grid;gap:0.1rem}",
    ".w-photosynthesis .ps-sl-h{display:flex;justify-content:space-between;align-items:baseline;gap:0.4rem;font-size:0.86rem;font-weight:700}",
    ".w-photosynthesis .ps-sl-v{font-family:var(--font-mono);font-variant-numeric:tabular-nums;color:var(--accent-ink);white-space:nowrap}",
    ".w-photosynthesis input[type=range]{width:100%;min-height:40px;margin:0;accent-color:var(--accent);cursor:pointer}",
    ".w-photosynthesis .ps-kv{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0.3rem}",
    ".w-photosynthesis .ps-kvi{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:0.3rem 0.5rem;display:flex;justify-content:space-between;align-items:center;gap:0.3rem;font-size:0.82rem}",
    ".w-photosynthesis .ps-kvi span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".w-photosynthesis .ps-kvi b{font-family:var(--font-mono);font-variant-numeric:tabular-nums}",
    ".w-photosynthesis .ps-rf{background:var(--surface);border:1.5px solid var(--line-strong);border-radius:var(--radius);padding:0.45rem 0.65rem;font-family:var(--font-mono);font-size:0.84rem;font-variant-numeric:tabular-nums;line-height:1.45}",
    ".w-photosynthesis .ps-status{border-left:4px solid var(--accent);background:var(--surface-2);border-radius:var(--radius);padding:0.5rem 0.7rem;font-size:0.87rem;line-height:1.45}",
    ".w-photosynthesis .ps-status.is-good{border-left-color:var(--good);background:var(--good-soft)}",
    ".w-photosynthesis .ps-status.is-warn{border-left-color:var(--warn);background:var(--warn-soft)}",
    ".w-photosynthesis .ps-status.is-bad{border-left-color:var(--bad);background:var(--bad-soft)}",
    ".w-photosynthesis .ps-status.is-c{border-left-color:var(--theme-c);background:var(--theme-c-soft)}",
    ".w-photosynthesis .ps-status.is-ahl{border-left-color:var(--ahl);background:var(--ahl-soft)}",
    ".w-photosynthesis .ps-pools{display:grid;gap:0.32rem;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:0.45rem 0.6rem}",
    ".w-photosynthesis .ps-pool{display:grid;grid-template-columns:6.8rem minmax(0,1fr) 2.7rem;align-items:center;gap:0.4rem;font-size:0.81rem;font-weight:700}",
    ".w-photosynthesis .ps-pool-name{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".w-photosynthesis .ps-bar{height:0.72rem;background:var(--surface-2);border:1px solid var(--line-strong);border-radius:var(--radius);overflow:hidden}",
    ".w-photosynthesis .ps-bar>i{display:block;height:100%;transition:width 0.3s ease}",
    ".w-photosynthesis .ps-pool-val{font-family:var(--font-mono);font-variant-numeric:tabular-nums;text-align:right;color:var(--ink-2)}",
    ".w-photosynthesis .ps-bands{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0.35rem}",
    ".w-photosynthesis .ps-band{justify-content:flex-start;text-align:left;font-size:0.81rem;padding:0.3rem 0.5rem}",
    ".w-photosynthesis .ps-band[aria-pressed=true]{background:var(--theme-c-soft);border-color:var(--theme-c);color:var(--ink)}",
    ".w-photosynthesis details{border:1px solid var(--line);border-radius:var(--radius);background:var(--surface);font-size:0.86rem}",
    ".w-photosynthesis details summary{cursor:pointer;font-weight:700;color:var(--accent-ink);min-height:40px;padding:0.35rem 0.65rem;display:flex;align-items:center}",
    ".w-photosynthesis details[open] summary{border-bottom:1px solid var(--line)}",
    ".w-photosynthesis details p{margin:0;padding:0.5rem 0.65rem;line-height:1.45;color:var(--ink-2)}",
    ".w-photosynthesis .wl-exam{font-size:0.84rem;line-height:1.45}",
    ".w-photosynthesis .ps-note{font-size:0.77rem;color:var(--muted);margin:0}",
    "@media(prefers-reduced-motion:reduce){.w-photosynthesis *{transition:none!important;animation:none!important}}"
  ].join("\n");

  var T = {
    tab0: L("1. Pigments & spectra", "1. 色素とスペクトル", "1. 色素與光譜", "1. 색소와 스펙트럼"),
    tab1: L("2. Limiting factors", "2. 限定要因", "2. 限制因子", "2. 제한 요인"),
    tab2: L("3. Light & Calvin cycle", "3. 光化学反応・カルビン回路", "3. 光反應與卡爾文循環", "3. 명반응과 캘빈 회로"),
    ahl: L("AHL", "AHL", "AHL", "AHL"),
    exam: L("Exam point", "試験の要点", "考試重點", "시험 핵심"),
    more: L("More detail", "詳しく見る", "更多詳情", "자세히 보기"),
    play: L("Play", "再生", "播放", "재생"),
    pause: L("Pause", "一時停止", "暫停", "일시 정지"),
    reset: L("Reset", "リセット", "重設", "초기화"),
    on: L("ON", "ON", "開啟", "켜짐"),
    off: L("OFF", "OFF", "關閉", "꺼짐"),

    // Tab 0
    mSpec: L("Absorption & action spectra", "吸収・作用スペクトル", "吸收與作用光譜", "흡수·작용 스펙트럼"),
    mChrom: L("Chromatography & Rf", "クロマトグラフィーと Rf", "色層分析與 Rf", "크로마토그래피와 Rf"),
    chlA: L("Chlorophyll a", "クロロフィル a (chlorophyll a)", "葉綠素 a (chlorophyll a)", "엽록소 a (chlorophyll a)"),
    chlB: L("Chlorophyll b", "クロロフィル b (chlorophyll b)", "葉綠素 b (chlorophyll b)", "엽록소 b (chlorophyll b)"),
    car: L("Carotenoids", "カロテノイド (carotenoids)", "類胡蘿蔔素 (carotenoids)", "카로티노이드 (carotenoids)"),
    action: L("Action spectrum (rate)", "作用スペクトル (光合成速度)", "作用光譜 (光合作用速率)", "작용 스펙트럼 (광합성 속도)"),
    chlAShort: L("Chl a", "Chl a", "葉綠素 a", "엽록소 a"),
    chlBShort: L("Chl b", "Chl b", "葉綠素 b", "엽록소 b"),
    carShort: L("Carotenoids", "カロテノイド", "類胡蘿蔔素", "카로티노이드"),
    actShort: L("Action rate", "作用速度", "作用速率", "작용 속도"),
    wlLbl: L("Wavelength", "波長 (wavelength)", "波長 (wavelength)", "파장 (wavelength)"),
    bBlue: L("Blue 435 nm", "青 435 nm", "藍光 435 nm", "파랑 435 nm"),
    bGreen: L("Green 540 nm", "緑 540 nm", "綠光 540 nm", "초록 540 nm"),
    bRed: L("Red 660 nm", "赤 660 nm", "紅光 660 nm", "빨강 660 nm"),
    axWl: L("Wavelength of light (nm)", "光の波長 (nm)", "光波長 (nm)", "빛의 파장 (nm)"),
    axAbs: L("% absorbance / rate", "吸収率・相対速度 (%)", "吸收率 / 相對速率 (%)", "흡수율 / 상대 속도 (%)"),
    cViolet: L("Violet", "紫", "紫", "보라"),
    cBlue: L("Blue", "青", "藍", "파랑"),
    cGreen: L("Green", "緑", "綠", "초록"),
    cYellow: L("Yellow", "黄", "黃", "노랑"),
    cOrange: L("Orange", "橙", "橙", "주황"),
    cRed: L("Red", "赤", "紅", "빨강"),
    specAria: L("Absorption and action spectra from 400 to 700 nm", "400〜700 nm の吸収・作用スペクトル", "400 至 700 nm 的吸收光譜與作用光譜", "400~700 nm 흡수 및 작용 스펙트럼"),
    specMsgVioletBlue: L("<strong>Blue-violet peak (~420–470 nm):</strong> Chlorophyll a, chlorophyll b, and carotenoids all absorb strongly here, exciting pigment electrons and driving the highest photosynthetic rate.",
      "<strong>青紫のピーク (約 420–470 nm):</strong> クロロフィル a・b とカロテノイドが強く光を吸収して電子を励起し、光合成速度が最大になります。",
      "<strong>藍紫光波峰 (約 420–470 nm)：</strong>葉綠素 a、葉綠素 b 與類胡蘿蔔素都強烈吸收此波段，激發色素電子並推動最高光合作用速率。",
      "<strong>청자색 정점 (~420–470 nm):</strong> 엽록소 a, 엽록소 b, 카로티노이드가 모두 강하게 흡수하여 전자를 들뜨게 하고 가장 높은 광합성 속도를 낸다."),
    specMsgGreen: L("<strong>Green trough (~515–565 nm):</strong> Chlorophyll absorbs very little green light — most green wavelengths are <strong>reflected or transmitted</strong> (making leaves look green), giving the lowest photosynthesis rate.",
      "<strong>緑の谷 (約 515–565 nm):</strong> クロロフィルは緑色の光をほとんど吸収せず、多くを<strong>反射・透過する</strong>（葉が緑に見える理由）ため、光合成速度は最低になります。",
      "<strong>綠光波谷 (約 515–565 nm)：</strong>葉綠素極少吸收綠光，大部分綠光被<strong>反射或透射</strong>（令葉片呈綠色），因此光合作用速率最低。",
      "<strong>초록색 골 (~515–565 nm):</strong> 엽록소는 초록색 빛을 거의 흡수하지 않고 대부분 <strong>반사하거나 투과</strong>시키므로(잎이 초록색으로 보이는 이유) 광합성 속도가 가장 낮다."),
    specMsgYellowOrange: L("<strong>Yellow–orange transition (~565–625 nm):</strong> Carotenoids drop off past 520 nm, while chlorophyll absorbance begins climbing toward the red peak.",
      "<strong>黄〜橙の移行帯 (約 565–625 nm):</strong> カロテノイドの吸収は 520 nm 付近で下がり、クロロフィルが赤のピークに向けて吸収を強めます。",
      "<strong>黃至橙過渡區 (約 565–625 nm)：</strong>類胡蘿蔔素的吸收在 520 nm 後下降，葉綠素則開始向紅光波峰上升。",
      "<strong>노랑–주황 전이 구간 (~565–625 nm):</strong> 카로티노이드는 520 nm 이후 감소하고, 엽록소는 빨간색 정점을 향해 흡수율이 올라간다."),
    specMsgRed: L("<strong>Red peak (~635–675 nm):</strong> Chlorophyll b (~642 nm) and chlorophyll a (~662 nm) absorb strongly in red light, producing a second major peak in the action spectrum.",
      "<strong>赤のピーク (約 635–675 nm):</strong> クロロフィル b (約 642 nm) とクロロフィル a (約 662 nm) が赤色光を強く吸収し、作用スペクトルに第2の大きなピークを作ります。",
      "<strong>紅光波峰 (約 635–675 nm)：</strong>葉綠素 b (約 642 nm) 與葉綠素 a (約 662 nm) 強烈吸收紅光，在作用光譜形成第二個主峰。",
      "<strong>빨간색 정점 (~635–675 nm):</strong> 엽록소 b(~642 nm)와 엽록소 a(~662 nm)가 빨간빛을 강하게 흡수하여 작용 스펙트럼의 두 번째 큰 정점을 만든다."),
    specMsgEdge: L("<strong>Far-red / UV edges:</strong> Beyond ~680 nm, photon energy is too low to excite chlorophyll reactions, so absorption and photosynthesis rate fall steeply.",
      "<strong>遠赤色・端の領域:</strong> 約 680 nm を超えると光子のエネルギーが不足し、吸収率も光合成速度も急に下がります。",
      "<strong>邊緣波段：</strong>超過約 680 nm 後光子能量不足以激發葉綠素反應，吸收率與光合作用速率急劇下降。",
      "<strong>원적색/가장자리 영역:</strong> ~680 nm를 넘으면 광자 에너지가 부족해져 흡수율과 광합성 속도가 급격히 떨어진다."),
    specMore: L("Absorption spectra measure % light absorbed by each isolated pigment. The action spectrum measures overall photosynthesis rate across wavelengths: it closely tracks the combined peaks (430–460 nm and 640–670 nm), yet never drops all the way to zero in green because accessory pigments and internal leaf scattering capture ~20% of green light.",
      "吸収スペクトルは各色素が吸収する光の割合を示し、作用スペクトルは各波長での光合成速度を示します。両者のピーク (青紫と赤) は一致しますが、補助色素や葉の内部での散乱により緑でも光合成速度は完全にはゼロになりません。",
      "吸收光譜量度個別色素吸收光的百分比；作用光譜量度各波長的整體光合作用速率。兩者在藍紫和紅光都有波峰，但在綠光處作用光譜不會降至零，因為輔助色素及葉肉內部的散射仍能利用約 20% 綠光。",
      "흡수 스펙트럼은 각 색소가 흡수한 빛의 비율을, 작용 스펙트럼은 파장별 전체 광합성 속도를 나타낸다. 두 스펙트럼의 청자색과 빨간색 정점은 일치하지만, 보조 색소와 잎 내부 산란 때문에 초록색 영역에서도 작용 속도가 0까지 떨어지지는 않는다."),
    specExam: L("Chlorophyll absorbs violet-blue (~430–460 nm) and red (~640–665 nm) and reflects green (~520–560 nm). Accessory pigments (chlorophyll b, carotenoids) widen the range of wavelengths used in photosynthesis (C1.3.5–C1.3.6).",
      "クロロフィルは青紫 (約 430–460 nm) と赤 (約 640–665 nm) を吸収し、緑を反射する。補助色素が利用できる波長域を広げる (C1.3.5–C1.3.6)。",
      "葉綠素吸收藍紫光 (約 430–460 nm) 和紅光 (約 640–665 nm)，並反射綠光 (約 520–560 nm)。輔助色素擴闊光合作用可利用的波長範圍 (C1.3.5–C1.3.6)。",
      "엽록소는 청자색(~430–460 nm)과 빨간색(~640–665 nm) 빛을 흡수하고 초록빛을 반사한다. 보조 색소가 광합성에 쓰이는 파장 범위를 넓힌다 (C1.3.5–C1.3.6)."),

    // Chromatography
    chromAria: L("Chromatography strip separating four photosynthetic pigments with an interactive Rf ruler", "4 種類の光合成色素を分離するクロマトグラフィーと Rf 定規", "分離四種光合色素的色層分析紙與 Rf 標尺", "네 가지 광합성 색소를 분리하는 크로마토그래피와 Rf 자"),
    origin: L("Origin (0 mm)", "原点 (0 mm)", "原點 (0 mm)", "원점 (0 mm)"),
    solFront: L("Solvent front", "溶媒前線", "溶劑前沿", "용매 전선"),
    sfCtrl: L("Solvent front distance", "溶媒前線の移動距離", "溶劑前沿移動距離", "용매 전선 이동 거리"),
    rulerPos: L("Ruler position", "定規の位置", "標尺位置", "자 위치"),
    pigBands: L("Select a pigment band to measure", "測定する色素バンドを選択", "選擇要量度的色素帶", "측정할 색소 띠 선택"),
    bandCar: L("Carotene (orange)", "カロテン (橙)", "胡蘿蔔素 (橙)", "카로틴 (주황)"),
    bandChlA: L("Chlorophyll a (blue-green)", "クロロフィル a (青緑)", "葉綠素 a (藍綠)", "엽록소 a (청록)"),
    bandChlB: L("Chlorophyll b (yellow-green)", "クロロフィル b (黄緑)", "葉綠素 b (黃綠)", "엽록소 b (황록)"),
    bandXan: L("Xanthophyll (yellow)", "キサントフィル (黄)", "葉黃素 (黃)", "잔토필 (노랑)"),
    bandDescCar: L("<strong>Carotene (Rf ≈ 0.92):</strong> Least polar hydrocarbon; dissolves most readily in the non-polar solvent and moves closest to the solvent front.",
      "<strong>カロテン (Rf ≈ 0.92):</strong> 最も極性が低い炭化水素で、非極性溶媒によく溶け、溶媒前線のすぐ近くまで移動します。",
      "<strong>胡蘿蔔素 (Rf ≈ 0.92)：</strong>極性最低的碳氫化合物，最易溶於非極性溶劑，因此移動得最接近溶劑前沿。",
      "<strong>카로틴 (Rf ≈ 0.92):</strong> 극성이 가장 낮은 탄화수소로, 비극성 용매에 가장 잘 녹아 용매 전선 바로 아래까지 이동한다."),
    bandDescChlA: L("<strong>Chlorophyll a (Rf ≈ 0.58):</strong> Moderately non-polar (methyl –CH₃ side group); travels further than chlorophyll b.",
      "<strong>クロロフィル a (Rf ≈ 0.58):</strong> クロロフィル b より極性がやや低く（メチル基 –CH₃）、より遠くへ移動します。",
      "<strong>葉綠素 a (Rf ≈ 0.58)：</strong>極性較葉綠素 b 低 (含甲基 –CH₃)，在色層分析中移動得較葉綠素 b 遠。",
      "<strong>엽록소 a (Rf ≈ 0.58):</strong> 메틸기(–CH₃) 때문에 엽록소 b보다 극성이 작아 더 멀리 이동한다."),
    bandDescChlB: L("<strong>Chlorophyll b (Rf ≈ 0.40):</strong> Contains a polar aldehyde (–CHO) group, increasing adsorption to the polar stationary phase so it travels slowest.",
      "<strong>クロロフィル b (Rf ≈ 0.40):</strong> 極性の高いアルデヒド基 (–CHO) を持つため固定相に最も強く吸着され、移動が最も遅くなります。",
      "<strong>葉綠素 b (Rf ≈ 0.40)：</strong>含有極性醛基 (–CHO)，最容易吸附在極性固定相上，移動距離最短。",
      "<strong>엽록소 b (Rf ≈ 0.40):</strong> 극성 알데하이드기(–CHO)가 있어 정지상에 가장 강하게 흡착되므로 가장 느리게 이동한다."),
    bandDescXan: L("<strong>Xanthophyll (Rf ≈ 0.75):</strong> Slightly more polar than carotene due to oxygen-containing groups, so it travels below carotene but above chlorophyll a.",
      "<strong>キサントフィル (Rf ≈ 0.75):</strong> 酸素を含む基によりカロテンよりやや極性が高く、カロテンの下・クロロフィル a の上に分離されます。",
      "<strong>葉黃素 (Rf ≈ 0.75)：</strong>含氧基團使其極性略高於胡蘿蔔素，因此位於胡蘿蔔素之下、葉綠素 a 之上。",
      "<strong>잔토필 (Rf ≈ 0.75):</strong> 산소 포함 작용기 때문에 카로틴보다 극성이 약간 높아 카로틴 아래, 엽록소 a 위쪽에 위치한다."),
    bandDescManual: L("Move the ruler over any band (or click a band button) to measure its distance from the pencil origin line and verify that Rf stays constant when the solvent front changes.",
      "定規をいずれかのバンドに合わせる（またはボタンを押す）と、鉛筆で引いた原点からの距離を測れ、溶媒前線が変わっても Rf 値が一定になることを確認できます。",
      "移動標尺到任何一條色素帶上（或按色素按鈕），即可量度它從鉛筆原點線移動的距離，並驗證溶劑前沿改變時 Rf 值保持不變。",
      "자를 색소 띠 위로 옮기거나 버튼을 눌러 연필 원점선으로부터 이동한 거리를 재고, 용매 전선이 바뀌어도 Rf 값이 일정함을 확인하시오."),
    rfDist: L("Pigment moved", "色素の移動距離", "色素移動距離", "색소 이동 거리"),
    rfFront: L("Solvent front", "溶媒前線", "溶劑前沿", "용매 전선"),
    chromMore: L("Mark the origin in pencil (graphite is insoluble, unlike ink). Always measure from the origin line to the centre of each pigment band. Because both pigment and solvent advance proportionally, Rf is constant for a given pigment and solvent system.",
      "原点は鉛筆で引きます（インクは溶媒に溶けるため）。距離は原点から各バンドの中心まで測ります。色素と溶媒の移動距離は比例するため、同じ条件なら Rf 値は一定になります。",
      "原點線必須用鉛筆繪畫（墨水會溶於溶劑）。量度時由原點線量至每條色素帶的中心。由於色素與溶劑按比例同時推進，在相同溶劑系統下 Rf 值恆定。",
      "원점선은 연필로 그린다(잉크는 용매에 녹는다). 항상 원점선에서 각 색소 띠의 중심까지 잰다. 색소와 용매가 비례해서 이동하므로 같은 조건에서 Rf 값은 일정하다."),
    chromExam: L("Rf = distance moved by pigment ÷ distance moved by solvent front (always ≤ 1). Used in paper or thin-layer chromatography to identify pigments (C1.3.4).",
      "Rf = 色素の移動距離 ÷ 溶媒前線の移動距離（常に 1 以下）。色素の同定に用いる (C1.3.4)。",
      "Rf = 色素移動距離 ÷ 溶劑前沿移動距離（必定 ≤ 1）。用於色層分析中辨識色素 (C1.3.4)。",
      "Rf = 색소가 이동한 거리 ÷ 용매 전선이 이동한 거리 (항상 ≤ 1). 크로마토그래피로 색소를 식별하는 데 쓴다 (C1.3.4)."),

    // Tab 1
    limAria: L("Aquatic plant photosynthesis experiment and limiting factor curve", "水草の光合成実験と限定要因のグラフ", "水生植物光合作用實驗與限制因子曲線", "수생 식물 광합성 실험과 제한 요인 그래프"),
    lightLbl: L("Light intensity", "光の強さ (light intensity)", "光照強度 (light intensity)", "빛의 세기 (light intensity)"),
    co2Lbl: L("CO₂ concentration", "CO₂ 濃度 (CO₂ conc.)", "CO₂ 濃度 (CO₂ conc.)", "CO₂ 농도 (CO₂ conc.)"),
    tempLbl: L("Temperature", "温度 (temperature)", "溫度 (temperature)", "온도 (temperature)"),
    ambBtn: L("Ambient 0.04%", "大気 0.04%", "大氣 0.04%", "대기 0.04%"),
    enrBtn: L("Enriched 0.12%", "高濃度 0.12%", "增濃 0.12%", "농축 0.12%"),
    rateLbl: L("Photosynthesis rate", "光合成速度", "光合作用速率", "광합성 속도"),
    limLbl: L("Limiting factor", "限定要因 (limiting factor)", "限制因子 (limiting factor)", "제한 요인 (limiting factor)"),
    axLight: L("Light intensity (a.u.)", "光の強さ (任意単位)", "光照強度 (任意單位)", "빛의 세기 (임의 단위)"),
    axRate: L("Rate (% of max)", "速度 (最大比 %)", "速率 (佔最高 %)", "속도 (최대 대비 %)"),
    curCurve: L("Current conditions", "現在の条件", "現時條件", "현재 조건"),
    refCurve: L("Ref: 0.12% CO₂, 29 °C", "基準: 0.12% CO₂, 29 °C", "參考: 0.12% CO₂, 29 °C", "기준: 0.12% CO₂, 29 °C"),
    opPoint: L("Operating point", "現在の動作点", "現時操作點", "현재 작동점"),
    o2Rate: L("O₂ rate", "O₂ 発生速度", "O₂ 釋放速率", "O₂ 발생 속도"),
    denatTag: L("Denaturing!", "変性中！", "正在變性！", "변성 중!"),
    limZeroL: L("No light (0 a.u.): Light-dependent reactions cannot proceed, so photosynthesis stops.",
      "光がありません (0): 光化学反応が起きず、光合成は停止します。",
      "沒有光 (0)：光依賴反應無法進行，光合作用停止。",
      "빛 없음 (0): 명반응이 일어나지 않아 광합성이 멈춘다."),
    limZeroC: L("No CO₂ (0.00%): Carbon fixation in the Calvin cycle stops, so photosynthesis rate is zero.",
      "CO₂ がありません (0.00%): カルビン回路の炭素固定が止まり、光合成速度はゼロです。",
      "沒有 CO₂ (0.00%)：卡爾文循環的固碳作用停止，光合作用速率為零。",
      "CO₂ 없음 (0.00%): 캘빈 회로의 탄소 고정이 멈추어 광합성 속도가 0이다."),
    limDenat: L("<strong>Enzymes denaturing (> 38 °C):</strong> High thermal vibration disrupts weak bonds in Rubisco and Calvin-cycle enzymes, altering active sites so rate collapses regardless of light or CO₂.",
      "<strong>酵素の変性 (> 38 °C):</strong> 高温によりルビスコ (Rubisco) などカルビン回路の酵素の立体構造が壊れ、光や CO₂ を増やしても速度が急落します。",
      "<strong>酶正在變性 (> 38 °C)：</strong>過高溫度破壞 Rubisco 等卡爾文循環酶的空間結構，即使增加光照或 CO₂，速率仍會急劇下降。",
      "<strong>효소 변성 (> 38 °C):</strong> 고온으로 루비스코(Rubisco) 등 캘빈 회로 효소의 입체 구조가 파괴되어 빛이나 CO₂를 늘려도 속도가 급락한다."),
    limLight: L("<strong>Light intensity is limiting:</strong> You are on the rising slope of the curve — increasing light intensity directly increases ATP and reduced NADP supply, raising the rate.",
      "<strong>光の強さが限定要因:</strong> グラフの上昇部分にあります。光を強くすると ATP と還元型 NADP の供給が増え、速度が上がります。",
      "<strong>光照強度是限制因子：</strong>操作點位於曲線上升段，增強光照可直接增加 ATP 與還原型 NADP 供應，提升速率。",
      "<strong>빛의 세기가 제한 요인:</strong> 그래프의 상승 구간에 있다. 빛을 세게 하면 ATP와 환원형 NADP 공급이 늘어 속도가 올라간다."),
    limCo2: L("<strong>CO₂ concentration is limiting:</strong> The curve has plateaued below the reference curve. Increasing light no longer helps — enriching CO₂ (e.g. 0.04% → 0.12%) raises carbon fixation.",
      "<strong>CO₂ 濃度が限定要因:</strong> 曲線は基準線より下で頭打ちです。光を強めても増えず、CO₂ 濃度を上げる（0.04% → 0.12%）と炭素固定が増えます。",
      "<strong>CO₂ 濃度是限制因子：</strong>曲線已在參考線下方趨於平緩。增加光照不再有效，提高 CO₂ 濃度（0.04% → 0.12%）才能提升固碳速率。",
      "<strong>CO₂ 농도가 제한 요인:</strong> 곡선이 기준선 아래에서 평평해졌다. 빛을 더 비추어도 늘지 않으며, CO₂ 농도를 높여야(0.04% → 0.12%) 속도가 오른다."),
    limTemp: L("<strong>Temperature is limiting:</strong> Low kinetic energy slows enzyme–substrate collisions (especially Rubisco). Raising temperature toward ~29 °C lifts the plateau.",
      "<strong>温度が限定要因:</strong> 分子の運動エネルギーが低く、酵素と基質の衝突が遅くなっています。最適温度 (~29 °C) へ近づけると上限が上がります。",
      "<strong>溫度是限制因子：</strong>低溫令分子動能較低，減慢酶與受質碰撞（特別是 Rubisco）。把溫度升近約 29 °C 可提高平台上限。",
      "<strong>온도가 제한 요인:</strong> 낮은 운동 에너지로 효소–기질 충돌이 느리다. 최적 온도(~29 °C) 쪽으로 높이면 최대 속도가 올라간다."),
    limTempHigh: L("<strong>Above optimal temperature (~29 °C):</strong> Excess thermal agitation is beginning to distort enzyme active sites (especially Rubisco), lowering the rate. Cooling back toward ~29 °C restores maximum activity.",
      "<strong>最適温度 (~29 °C) を超過:</strong> 過度な熱振動により酵素（特にルビスコ）の立体構造が歪み始め、速度が低下しています。約 29 °C へ戻すと最大速度が回復します。",
      "<strong>高於最適溫度 (~29 °C)：</strong>過高熱能開始使酶（尤其是 Rubisco）活性部位變形，令速率下降。降溫至約 29 °C 可恢復最高速率。",
      "<strong>최적 온도(~29 °C) 초과:</strong> 과도한 열진동으로 효소(특히 루비스코)의 활성 부위가 변형되기 시작해 속도가 떨어진다. ~29 °C로 낮추면 최대 활성이 회복된다."),
    limOpt: L("<strong>Near maximum capacity:</strong> Light, CO₂ (enriched), and temperature (~29 °C) are all close to optimal — rate approaches the reference maximum.",
      "<strong>ほぼ最大能力:</strong> 光・CO₂・温度がいずれも最適に近く、光合成速度は基準曲線の上限付近です。",
      "<strong>接近最高速率：</strong>光照、CO₂ 與溫度均接近最適水平，速率貼近參考曲線的上限。",
      "<strong>최대 능력에 가까움:</strong> 빛, CO₂, 온도가 모두 최적에 가까워 기준 곡선의 최대 속도에 근접해 있다."),
    limMore: L("In the lab, pondweed (e.g. Elodea) is placed in NaHCO₃ solution (CO₂ source) inside a thermostatic water bath while lamp distance varies light intensity (remember inverse-square law: light ∝ 1/d²). Count O₂ bubbles or measure gas syringe volume per minute, controlling temperature, plant mass, and equilibration time.",
      "実験ではオオカナダモなどを炭酸水素ナトリウム (NaHCO₃) 水溶液と恒温水槽に入れ、光源距離で光強度を変えます（距離の2乗に反比例）。O₂ の気泡数や体積を単位時間あたりで測ります。",
      "實驗中把水草放入碳酸氫鈉 (NaHCO₃) 溶液（提供 CO₂）及恆溫水浴內，以燈距調節光照強度，並量度每分鐘 O₂ 氣泡數或氣體體積（同時控制溫度與植物質量）。",
      "실험에서는 검정말 등을 NaHCO₃ 수용액과 항온 수조에 넣고 전등 거리를 바꾸며 분당 O₂ 기포 수나 기체 부피를 잰다."),
    limExam: L("<strong>Greenhouse vs FACE (C1.3.8):</strong> Enclosed greenhouses allow tight control of CO₂, temperature, and water, predicting high yield gains. Outdoor <strong>FACE</strong> (Free-Air CO₂ Enrichment) rings test real crops under natural wind, soil nutrients, and drought — showing smaller growth gains because water/mineral limits still apply.",
      "<strong>温室 vs 開放系 (FACE, C1.3.8):</strong> 閉鎖温室は温度や CO₂ を厳密に制御できるが人工的。野外の <strong>FACE</strong> 実験は自然な気象や土壌栄養の制約下で将来の光合成を予測できる。",
      "<strong>溫室 vs 戶外 FACE (C1.3.8)：</strong>密閉溫室可精確控制溫度、水分和 CO₂，但忽略野外限制；戶外<strong>自由空氣二氧化碳增濃 (FACE)</strong> 實驗在自然天氣和土壤養分限制下測試作物，更具生態真實性。",
      "<strong>온실 vs 야외 FACE (C1.3.8):</strong> 밀폐 온실은 변인을 엄격히 통제할 수 있지만 인위적이다. 야외 <strong>FACE</strong> 실험은 자연 날씨와 토양 무기염류 제한 속에서 미래 광합성을 예측한다."),

    // Tab 2
    calAria: L("Chloroplast thylakoid light-dependent reactions and stroma Calvin cycle", "葉緑体のチラコイド（光化学反応）とストロマ（カルビン回路）の連動モデル", "葉綠體類囊體（光反應）與基質（卡爾文循環）互動示意圖", "엽록체 틸라코이드(명반응)와 스트로마(캘빈 회로) 상호 의존 모형"),
    nonCyclic: L("Non-cyclic", "非循環的", "非循環式", "비순환적"),
    cyclic: L("Cyclic (PSI only)", "循環的 (PSIのみ)", "循環式 (僅 PSI)", "순환적 (PSI만)"),
    lightSwitch: L("Light", "光", "光照", "빛"),
    co2Switch: L("CO₂ supply", "CO₂ 供給", "CO₂ 供應", "CO₂ 공급"),
    thyHead: L("Thylakoid · Light-dependent", "チラコイド · 光化学反応", "類囊體 · 光依賴反應", "틸라코이드 · 명반응"),
    strHead: L("Stroma · Calvin cycle", "ストロマ · カルビン回路", "基質 · 卡爾文循環", "스트로마 · 캘빈 회로"),
    lumen: L("Thylakoid lumen (H⁺)", "チラコイド内腔 (H⁺)", "類囊體腔 (H⁺)", "틸라코이드 내강 (H⁺)"),
    photolysis: L("Photolysis: H₂O → ½O₂ + 2H⁺ + 2e⁻", "光分解: H₂O → ½O₂ + 2H⁺ + 2e⁻", "光解: H₂O → ½O₂ + 2H⁺ + 2e⁻", "광분해: H₂O → ½O₂ + 2H⁺ + 2e⁻"),
    atpSyn: L("ATP synthase", "ATP 合成酵素", "ATP 合酶", "ATP 합성 효소"),
    redNadp: L("Reduced NADP", "還元型 NADP", "還原型 NADP", "환원형 NADP"),
    glucoseOut: L("Glucose & organic molecules", "グルコース・有機物", "葡萄糖與有機分子", "포도당 및 유기물"),
    stalledTag: L("ETC stalled (no ADP / NADP⁺)", "電子伝達停止 (ADP/NADP⁺不足)", "電子傳遞受阻 (缺 ADP/NADP⁺)", "ETC 정체 (ADP/NADP⁺ 부족)"),
    noLightTag: L("Darkness: no electron excitation", "暗黒: 電子励起なし", "黑暗：無電子激發", "어둠: 전자 들뜸 없음"),
    noCo2Tag: L("No CO₂ fixation", "CO₂ 固定停止", "停止固碳", "CO₂ 고정 중단"),
    pRubp: L("RuBP (5C)", "RuBP (5C)", "RuBP (5C)", "RuBP (5C)"),
    pGp: L("GP (3C)", "GP (3C)", "GP (3C)", "GP (3C)"),
    pTp: L("TP (3C)", "TP (3C)", "TP (3C)", "TP (3C)"),
    pAtp: L("ATP", "ATP", "ATP", "ATP"),
    pNadph: L("Reduced NADP", "還元型 NADP", "還原型 NADP", "환원형 NADP"),
    legProton: L("H⁺ gradient", "H⁺ 濃度勾配", "H⁺ 梯度", "H⁺ 기울기"),
    legElec: L("excited e⁻", "励起電子 e⁻", "激發電子 e⁻", "들뜬 전자 e⁻"),
    legCyclic: L("cyclic e⁻ path", "循環電子経路", "循環電子路徑", "순환 전자 경로"),
    msgSteady: L("<strong>Steady photosynthesis (Light ON + CO₂ ON):</strong> Non-cyclic photophosphorylation splits H₂O (releasing O₂) and supplies both <strong>ATP</strong> and <strong>reduced NADP</strong> to the stroma. The Calvin cycle fixes CO₂ onto RuBP (via Rubisco) → GP → TP → RuBP regeneration + glucose.",
      "<strong>定常状態 (光 ON + CO₂ ON):</strong> 非循環的光リン酸化で水が光分解 (O₂ 発生) し、<strong>ATP</strong> と<strong>還元型 NADP</strong> がストロマへ供給されます。カルビン回路で RuBP → GP → TP → RuBP 再生と糖合成が連続します。",
      "<strong>穩定光合作用 (光照開啟 + CO₂ 開啟)：</strong>非循環式光合磷酸化把水光解（釋出 O₂），為基質提供 <strong>ATP</strong> 與<strong>還原型 NADP</strong>。卡爾文循環經 Rubisco 把 CO₂ 固定到 RuBP → GP → TP → 再生 RuBP 及合成葡萄糖。",
      "<strong>정상 광합성 (빛 ON + CO₂ ON):</strong> 비순환적 광인산화에서 물이 광분해되어 O₂를 내놓고, 스트로마로 <strong>ATP</strong>와 <strong>환원형 NADP</strong>를 공급한다. 캘빈 회로는 RuBP → GP → TP → RuBP 재생 및 포도당 합성을 계속한다."),
    msgDark: L("<strong>Lights OFF (Darkness):</strong> Photolysis and ETC stop, so <strong>ATP and reduced NADP drop</strong>. CO₂ fixation continues briefly using existing RuBP, forming <strong>GP</strong>, but GP cannot be reduced to TP or regenerate RuBP — therefore <strong>GP builds up while RuBP and TP fall</strong>.",
      "<strong>消灯 (暗黒):</strong> 光分解と電子伝達系が止まり、<strong>ATP と還元型 NADP が急減</strong>します。残った RuBP で CO₂ 固定が一時的に進み <strong>GP が増加</strong>しますが、TP への還元と RuBP 再生が止まるため <strong>RuBP と TP は減少</strong>します。",
      "<strong>關燈（黑暗）：</strong>光解與電子傳遞鏈停止，<strong>ATP 與還原型 NADP 下降</strong>。現有 RuBP 仍可短暫固定 CO₂ 生成 GP，但 GP 無法被還原為 TP 亦無法再生 RuBP —— 因此 <strong>GP 累積升高，而 RuBP 與 TP 下降</strong>。",
      "<strong>빛 OFF (어둠):</strong> 광분해와 전자 전달계가 멈춰 <strong>ATP와 환원형 NADP가 감소</strong>한다. 남은 RuBP로 CO₂ 고정이 잠시 계속되어 GP가 생기지만 TP 환원과 RuBP 재생이 멈추므로 <strong>GP는 쌓이고 RuBP와 TP는 떨어진다</strong>."),
    msgNoCo2: L("<strong>CO₂ Supply OFF:</strong> Carbon fixation stops immediately, so <strong>GP drops</strong> while remaining GP/TP still regenerate into <strong>RuBP, which builds up</strong>. Crucially, because the Calvin cycle stops using ATP and reduced NADP, <strong>ATP and reduced NADP back up</strong>, depleting ADP and NADP⁺ and <strong>stalling the light-dependent ETC</strong>!",
      "<strong>CO₂ 供給 OFF:</strong> 炭素固定が止まり <strong>GP が減少</strong>、残った TP から再生された <strong>RuBP が蓄積</strong>します。さらにカルビン回路が ATP と還元型 NADP を消費しないため<strong>これらが蓄積し、ADP と NADP⁺ が枯渇して光化学系の電子伝達も停滞</strong>します。",
      "<strong>切斷 CO₂ 供應：</strong>固碳立即停止，<strong>GP 下降</strong>，而剩餘的 TP 仍消耗 ATP 再生為 <strong>RuBP，令 RuBP 累積升高</strong>。更重要的是，卡爾文循環停止消耗 ATP 和還原型 NADP，使 <strong>ATP 與還原型 NADP 積壓</strong>、ADP 與 NADP⁺ 耗盡，進而<strong>令類囊體電子傳遞受阻停滯</strong>！",
      "<strong>CO₂ 공급 OFF:</strong> 탄소 고정이 멈춰 <strong>GP가 떨어지고</strong>, 남은 TP가 재생되어 <strong>RuBP가 쌓인다</strong>. 더 중요하게는, 캘빈 회로가 ATP와 환원형 NADP를 쓰지 않으므로 <strong>ATP와 환원형 NADP가 누적</strong>되어 ADP와 NADP⁺가 고갈되고 <strong>명반응 전자 전달계(ETC)까지 멈춘다</strong>!"),
    msgBothOff: L("<strong>Both Light OFF & CO₂ OFF:</strong> Both thylakoid photophosphorylation and Calvin-cycle carbon fixation are halted; ATP and reduced NADP stay depleted and pools remain frozen.",
      "<strong>光 OFF かつ CO₂ OFF:</strong> チラコイドでの光リン酸化もカルビン回路の炭素固定も停止し、ATP と還元型 NADP は枯渇したままです。",
      "<strong>光照與 CO₂ 同時關閉：</strong>類囊體光合磷酸化與卡爾文循環固碳同時停止；ATP 與還原型 NADP 保持耗盡狀態。",
      "<strong>빛 OFF 및 CO₂ OFF:</strong> 틸라코이드 광인산화와 캘빈 회로 탄소 고정이 모두 중단되어 ATP와 환원형 NADP가 고갈된 채 유지된다."),
    msgCyclic: L("<strong>Cyclic photophosphorylation (PSI only):</strong> Excited electrons from PSI cycle back to the ETC to pump H⁺ and generate <strong>ATP only</strong> — NO photolysis (no O₂) and <strong>NO reduced NADP</strong>. Without reduced NADP, GP cannot be reduced to TP, so GP accumulates unless non-cyclic flow supplies reduced NADP.",
      "<strong>循環的光リン酸化 (PSI のみ):</strong> PSI で励起された電子が電子伝達系へ戻り、H⁺ をくみ出して <strong>ATP のみ</strong>を合成します（光分解なし・O₂ 発生なし・<strong>還元型 NADP なし</strong>）。還元型 NADP がないため GP の還元が止まります。",
      "<strong>循環式光合磷酸化（僅 PSI）：</strong>來自 PSI 的激發電子回流至電子傳遞鏈泵入 H⁺，<strong>只產生 ATP</strong> —— 沒有水的光解（無 O₂ 釋出）亦<strong>沒有還原型 NADP</strong>。缺乏還原型 NADP 時 GP 無法還原成 TP，因此需配合非循環式運作。",
      "<strong>순환적 광인산화 (PSI만 작동):</strong> PSI의 들뜬 전자가 전자 전달계로 되돌아가 H⁺를 퍼 올려 <strong>ATP만</strong> 만든다(광분해 없음, O₂ 방출 없음, <strong>환원형 NADP 없음</strong>). 환원형 NADP가 없으면 GP를 TP로 환원할 수 없다."),
    calMore: L("Photosystems (C1.3.9–C1.3.10) use an antenna array of different pigments to capture a wider wavelength range and funnel energy to a reaction centre chlorophyll. The thylakoid's tiny lumen volume builds a steep H⁺ gradient rapidly (C1.3.14). Outside the cycle, TP plus mineral nitrates and sulfates are used to synthesise glucose, cellulose, lipids, and amino acids (C1.3.18).",
      "光化学系 (C1.3.9–10) は多様な色素のアンテナ配列で広い波長を捉え反応中心へ集めます。チラコイド内腔は体積が小さく急な H⁺ 勾配を素早く作れます (C1.3.14)。TP と無機塩類（硝酸・硫酸など）から糖やアミノ酸が合成されます (C1.3.18)。",
      "光系統 (C1.3.9–C1.3.10) 利用不同色素組成的天線陣列吸收更寬波長並傳遞能量至反應中心。類囊體腔體積極小，能迅速建立陡峭的 H⁺ 梯度 (C1.3.14)。離開循環的 TP 結合硝酸鹽、硫酸鹽等礦物養分，合成碳水化合物與氨基酸 (C1.3.18)。",
      "광계(C1.3.9–10)는 여러 색소로 된 안테나 배열로 넓은 파장을 흡수해 반응 중심에 에너지를 모은다. 틸라코이드 내강은 부피가 작아 가파른 H⁺ 기울기를 빠르게 만든다(C1.3.14). TP와 무기 양분(질산염·황산염)으로 탄수화물과 아미노산을 합성한다(C1.3.18)."),
    calExam: L("<strong>Interdependence (C1.3.19):</strong> Light OFF → no ATP/reduced NADP → GP ↑, RuBP ↓. CO₂ OFF → RuBP ↑, GP ↓, AND ATP/reduced NADP accumulate (no ADP/NADP⁺ returned) → light-dependent ETC stalls!",
      "<strong>相互依存 (C1.3.19):</strong> 光 OFF → ATP/還元型 NADP 不足 → GP↑・RuBP↓。CO₂ OFF → RuBP↑・GP↓ に加え ATP/還元型 NADP が蓄積 (ADP/NADP⁺ 不足) → 電子伝達系も停止！",
      "<strong>相互依存 (C1.3.19)：</strong>關燈 → 缺 ATP/還原型 NADP → GP↑、RuBP↓。缺 CO₂ → RuBP↑、GP↓，且 ATP 與還原型 NADP 積壓（缺 ADP/NADP⁺ 回收）→ 光反應電子傳遞鏈亦受阻！",
      "<strong>상호 의존성 (C1.3.19):</strong> 빛 OFF → ATP/환원형 NADP 부족 → GP↑, RuBP↓. CO₂ OFF → RuBP↑, GP↓, 그리고 ATP/환원형 NADP 누적(ADP/NADP⁺ 부족) → 명반응 ETC 정체!")
  };

  /* ---------- helpers ---------- */
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function f1(v) { return Math.round(v * 10) / 10; }
  function f2(v) { return (Math.round(v * 100) / 100).toFixed(2); }
  function reduced() {
    try { return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }
    catch (e) { return false; }
  }
  function el(tag, attrs, kids) {
    var n = document.createElement(tag), k, v;
    if (attrs) {
      for (k in attrs) {
        v = attrs[k];
        if (v == null || v === false) continue;
        if (k === "class") n.className = v;
        else if (k === "text") n.textContent = v;
        else if (k === "html") n.innerHTML = v;
        else if (k.slice(0, 2) === "on" && typeof v === "function") n.addEventListener(k.slice(2), v);
        else n.setAttribute(k, v === true ? "" : String(v));
      }
    }
    if (kids != null) {
      (Array.isArray(kids) ? kids : [kids]).forEach(function (c) {
        if (c == null || c === false) return;
        n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
      });
    }
    return n;
  }
  function sv(tag, attrs, kids) {
    var n = document.createElementNS(NS, tag), k, v;
    if (attrs) {
      for (k in attrs) {
        v = attrs[k];
        if (v == null || v === false) continue;
        if (k === "text") n.textContent = v;
        else n.setAttribute(k, String(v));
      }
    }
    if (kids != null) {
      (Array.isArray(kids) ? kids : [kids]).forEach(function (c) {
        if (c == null || c === false) return;
        n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
      });
    }
    return n;
  }
  function ensureCss() {
    if (document.getElementById(STYLE_ID)) return;
    var st = document.createElement("style");
    st.id = STYLE_ID;
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  /* ---------- Tab 0 math: Spectra & Chromatography ---------- */
  function gauss(x, mu, sig) {
    var z = (x - mu) / sig;
    return Math.exp(-0.5 * z * z);
  }
  function edgeFade(nm) {
    return nm <= 675 ? 1 : clamp(1 - (nm - 675) / 28, 0.05, 1);
  }
  function absChlA(nm) {
    var v = (84 * gauss(nm, 430, 15) + 32 * gauss(nm, 412, 13) + 72 * gauss(nm, 662, 12) + 18 * gauss(nm, 620, 20) + 4) * edgeFade(nm);
    return clamp(v, 2, 96);
  }
  function absChlB(nm) {
    var v = (82 * gauss(nm, 453, 15) + 26 * gauss(nm, 434, 14) + 56 * gauss(nm, 642, 12) + 14 * gauss(nm, 600, 18) + 4) * (nm <= 662 ? 1 : clamp(1 - (nm - 662) / 30, 0.04, 1));
    return clamp(v, 2, 95);
  }
  function absCar(nm) {
    var v = 64 * gauss(nm, 448, 17) + 60 * gauss(nm, 478, 15) + 32 * gauss(nm, 418, 15) + 2;
    if (nm > 505) v = v * Math.exp(-0.5 * Math.pow((nm - 505) / 14, 2)) + 1.5;
    return clamp(v, 1, 90);
  }
  function actRate(nm) {
    var v = (88 * gauss(nm, 438, 22) + 54 * gauss(nm, 478, 22) + 84 * gauss(nm, 655, 22) + 20 * gauss(nm, 550, 55) + 6) * (nm <= 672 ? 1 : clamp(1 - (nm - 672) / 28, 0.06, 1));
    return clamp(v, 4, 96);
  }

  var BANDS = [
    { id: "car", rf: 0.92, col: "var(--theme-d)", lbl: "bandCar", desc: "bandDescCar", short: L("Carotene", "カロテン", "胡蘿蔔素", "카로틴") },
    { id: "xan", rf: 0.75, col: "var(--c-sulfur)", lbl: "bandXan", desc: "bandDescXan", short: L("Xanthophyll", "キサントフィル", "葉黃素", "잔토필") },
    { id: "chlA", rf: 0.58, col: "var(--accent)", lbl: "bandChlA", desc: "bandDescChlA", short: L("Chl a", "Chl a", "葉綠素 a", "엽록소 a") },
    { id: "chlB", rf: 0.40, col: "var(--theme-c)", lbl: "bandChlB", desc: "bandDescChlB", short: L("Chl b", "Chl b", "葉綠素 b", "엽록소 b") }
  ];

  var WL_BANDS = [
    { a: 400, b: 440, col: "var(--ahl)", name: "cViolet" },
    { a: 440, b: 490, col: "var(--theme-a)", name: "cBlue" },
    { a: 490, b: 565, col: "var(--good)", name: "cGreen" },
    { a: 565, b: 590, col: "var(--c-sulfur)", name: "cYellow" },
    { a: 590, b: 625, col: "var(--theme-d)", name: "cOrange" },
    { a: 625, b: 700, col: "var(--bad)", name: "cRed" }
  ];

  /* ---------- Tab 1 math: Limiting factors ---------- */
  function smin(a, b, p) {
    if (a <= 0 || b <= 0) return 0;
    return Math.pow(Math.pow(a, -p) + Math.pow(b, -p), -1 / p);
  }
  function fLight(Lval) {
    return Lval <= 0 ? 0 : clamp((1.18 * Lval) / (Lval + 18), 0, 1);
  }
  function fCo2(Cval) {
    return Cval <= 0 ? 0 : clamp((1.36 * Cval) / (Cval + 0.048), 0, 1);
  }
  function fTemp(Tval) {
    if (Tval <= 29) return clamp(Math.exp(-Math.pow((Tval - 29) / 17.5, 2)), 0.08, 1);
    var norm = 1 + Math.exp((29 - 38.5) / 1.7);
    return clamp(norm / (1 + Math.exp((Tval - 38.5) / 1.7)), 0.02, 1);
  }
  function calcRate(Lval, Cval, Tval) {
    var fl = fLight(Lval);
    var fc = fCo2(Cval);
    var ft = fTemp(Tval);
    if (fl <= 0 || fc <= 0) return { rate: 0, fl: fl, fc: fc, ft: ft };
    var cap = smin(fc, ft, 7);
    var r = 100 * smin(fl, cap, 6);
    return { rate: clamp(r, 0, 100), fl: fl, fc: fc, ft: ft };
  }

  /* ---------- Tab 2 math: Calvin & light-dependent pools ---------- */
  function computeTargets(lightOn, co2On, mode) {
    // Returns steady-state relative pool sizes (0..100) and pathway activity flags
    if (!lightOn && !co2On) {
      return {
        rubp: 45, gp: 22, tp: 15, atp: 8, nadph: 8,
        etcFlow: 0, photolysis: false, atpMade: false, nadphMade: false,
        fixation: 0, reduction: 0, regen: 0, key: "bothOff"
      };
    }
    if (!lightOn && co2On) {
      return {
        rubp: 8, gp: 92, tp: 12, atp: 10, nadph: 9,
        etcFlow: 0, photolysis: false, atpMade: false, nadphMade: false,
        fixation: 0.25, reduction: 0, regen: 0, key: "dark"
      };
    }
    if (lightOn && !co2On) {
      return {
        rubp: 92, gp: 10, tp: 16, atp: 95, nadph: mode === "cyclic" ? 9 : 94,
        etcFlow: 0.12, photolysis: mode === "noncyclic", atpMade: false, nadphMade: false,
        fixation: 0, reduction: 0.1, regen: 0.15, key: "noCo2"
      };
    }
    if (mode === "cyclic") {
      return {
        rubp: 18, gp: 82, tp: 16, atp: 84, nadph: 8,
        etcFlow: 0.85, photolysis: false, atpMade: true, nadphMade: false,
        fixation: 0.2, reduction: 0.08, regen: 0.15, key: "cyclic"
      };
    }
    return {
      rubp: 58, gp: 54, tp: 56, atp: 64, nadph: 62,
      etcFlow: 1, photolysis: true, atpMade: true, nadphMade: true,
      fixation: 1, reduction: 1, regen: 1, key: "steady"
    };
  }

  /* ---------- Widget Mount ---------- */
  function mount(root, ctx) {
    ensureCss();
    if (root.classList) root.classList.add("w-photosynthesis");
    root.innerHTML = "";

    var t = ctx && typeof ctx.t === "function" ? ctx.t : function (o) { return (o && o.en) || ""; };
    var opt = (ctx && ctx.options) || {};
    var curTab = (typeof opt.tab === "number" && opt.tab >= 0 && opt.tab <= 2) ? Math.floor(opt.tab) : 0;

    var noMotion = reduced();
    var playing = !noMotion;
    var visible = true;
    var dead = false;
    var raf = 0;
    var lastTs = 0;
    var simTime = 0;
    var io = null;
    var winCleanups = [];

    // Tab 0 state
    var t0Mode = "spectra"; // "spectra" | "chrom"
    var t0Nm = 540;
    var t0Show = { chlA: true, chlB: true, car: true, action: true };
    var t0Sf = 80;       // solvent front mm (60..100)
    var t0Band = "chlA"; // active band id or null
    var t0Ruler = 52;    // ruler position mm (0..t0Sf)

    // Tab 1 state
    var t1Light = 50;
    var t1Co2 = 0.04;
    var t1Temp = 22;
    var bubbles = [];
    for (var bi = 0; bi < 14; bi++) {
      bubbles.push({ xOff: ((bi * 37) % 19) - 9, yFrac: (bi / 14), r: 2.2 + (bi % 3) * 0.7 });
    }

    // Tab 2 state
    var t2Mode = "noncyclic"; // "noncyclic" | "cyclic"
    var t2Light = true;
    var t2Co2 = true;
    var pools = { rubp: 58, gp: 54, tp: 56, atp: 64, nadph: 62 };

    // Layout skeleton
    var wl = el("div", { class: "wl" });
    var tabBar = el("div", { class: "wl-tabs", role: "tablist", "aria-label": t(T.tab0) });
    var stage = el("div", { class: "wl-stage" });
    var panel = el("div", { class: "wl-panel" });
    wl.appendChild(tabBar);
    wl.appendChild(stage);
    wl.appendChild(panel);
    root.appendChild(wl);

    var tabDefs = [
      { id: 0, label: T.tab0, ahl: false },
      { id: 1, label: T.tab1, ahl: false },
      { id: 2, label: T.tab2, ahl: true }
    ];
    var tabBtns = tabDefs.map(function (td, i) {
      var kids = [t(td.label)];
      if (td.ahl) kids.push(el("span", { class: "ps-ahl", text: t(T.ahl) }));
      var b = el("button", {
        type: "button",
        role: "tab",
        "aria-selected": i === curTab ? "true" : "false",
        tabindex: i === curTab ? "0" : "-1",
        onClick: function () { selectTab(i); }
      }, kids);
      tabBar.appendChild(b);
      return b;
    });

    tabBar.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "Home" && e.key !== "End") return;
      var next = curTab;
      if (e.key === "ArrowRight") next = (curTab + 1) % 3;
      else if (e.key === "ArrowLeft") next = (curTab + 2) % 3;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = 2;
      e.preventDefault();
      selectTab(next);
      if (tabBtns[next] && typeof tabBtns[next].focus === "function") tabBtns[next].focus();
    });

    function clearWinListeners() {
      var list = winCleanups;
      winCleanups = [];
      list.forEach(function (fn) { try { fn(); } catch (e) { /* ignore */ } });
    }

    function selectTab(idx) {
      curTab = clamp(idx, 0, 2);
      tabBtns.forEach(function (b, i) {
        var on = i === curTab;
        b.setAttribute("aria-selected", on ? "true" : "false");
        b.setAttribute("tabindex", on ? "0" : "-1");
      });
      clearWinListeners();
      buildTab();
      kick();
    }

    // Dynamic update hooks for current tab
    var tabTick = null;

    function buildTab() {
      stage.innerHTML = "";
      panel.innerHTML = "";
      tabTick = null;
      if (curTab === 0) buildTab0();
      else if (curTab === 1) buildTab1();
      else buildTab2();
    }

    /* ================================================================
       TAB 0: Pigments, Absorption/Action Spectra & Chromatography
       ================================================================ */
    function buildTab0() {
      var modeRow = el("div", { class: "ps-seg" });
      var bSpec = el("button", {
        type: "button", class: "ps-btn", "aria-pressed": t0Mode === "spectra" ? "true" : "false",
        text: t(T.mSpec), onClick: function () { t0Mode = "spectra"; clearWinListeners(); buildTab(); }
      });
      var bChrom = el("button", {
        type: "button", class: "ps-btn", "aria-pressed": t0Mode === "chrom" ? "true" : "false",
        text: t(T.mChrom), onClick: function () { t0Mode = "chrom"; clearWinListeners(); buildTab(); }
      });
      modeRow.appendChild(bSpec);
      modeRow.appendChild(bChrom);
      panel.appendChild(modeRow);

      if (t0Mode === "spectra") buildTab0Spectra();
      else buildTab0Chrom();
    }

    function buildTab0Spectra() {
      var X0 = 56, X1 = 440, Y0 = 22, Y1 = 222;
      function px(nm) { return X0 + ((nm - 400) / 300) * (X1 - X0); }
      function py(pct) { return Y1 - (pct / 100) * (Y1 - Y0); }
      function makePath(fn) {
        var d = "", nm;
        for (nm = 400; nm <= 700; nm += 3) {
          d += (nm === 400 ? "M" : " L") + f1(px(nm)) + " " + f1(py(fn(nm)));
        }
        return d;
      }

      var svg = sv("svg", {
        viewBox: "0 0 460 296",
        class: "ps-drag",
        role: "img",
        tabindex: "0",
        "aria-label": t(T.specAria)
      });

      // Plot background & grid
      svg.appendChild(sv("rect", { x: X0, y: Y0, width: X1 - X0, height: Y1 - Y0, fill: "var(--surface)" }));
      [0, 25, 50, 75, 100].forEach(function (v) {
        var yy = f1(py(v));
        svg.appendChild(sv("line", { x1: X0, y1: yy, x2: X1, y2: yy, stroke: "var(--line)", "stroke-width": v === 0 ? "1.4" : "1" }));
        svg.appendChild(sv("text", { x: X0 - 6, y: yy + 4, "text-anchor": "end", class: "ps-mono ps-muted", text: String(v) }));
      });
      [400, 450, 500, 550, 600, 650, 700].forEach(function (nm) {
        var xx = f1(px(nm));
        svg.appendChild(sv("line", { x1: xx, y1: Y0, x2: xx, y2: Y1, stroke: "var(--line)", "stroke-width": nm === 400 ? "1.4" : "1" }));
        svg.appendChild(sv("text", { x: xx, y: 263, "text-anchor": "middle", class: "ps-mono ps-muted", text: String(nm) }));
      });

      // Visible wavelength colour markers below x-axis
      WL_BANDS.forEach(function (wb) {
        var xa = f1(px(wb.a)), xb = f1(px(wb.b));
        svg.appendChild(sv("rect", {
          x: xa, y: 226, width: f1(xb - xa), height: 18,
          fill: wb.col, "fill-opacity": "0.78", stroke: "var(--surface)", "stroke-width": "0.8"
        }));
      });
      svg.appendChild(sv("rect", { x: X0, y: 226, width: X1 - X0, height: 18, fill: "none", stroke: "var(--line-strong)", "stroke-width": "1" }));
      svg.appendChild(sv("text", { x: (X0 + X1) / 2, y: 286, "text-anchor": "middle", class: "ps-bold", text: t(T.axWl) }));
      svg.appendChild(sv("text", {
        x: 16, y: (Y0 + Y1) / 2, "text-anchor": "middle",
        transform: "rotate(-90 16 " + ((Y0 + Y1) / 2) + ")", class: "ps-bold", text: t(T.axAbs)
      }));

      // Axes frame
      svg.appendChild(sv("path", { d: "M" + X0 + " " + Y0 + " V" + Y1 + " H" + X1, fill: "none", stroke: "var(--ink)", "stroke-width": "1.6" }));

      // Curves
      var actArea = sv("path", {
        d: makePath(actRate) + " L" + X1 + " " + Y1 + " L" + X0 + " " + Y1 + " Z",
        fill: "var(--theme-b)", "fill-opacity": "0.09"
      });
      var pAct = sv("path", { d: makePath(actRate), fill: "none", stroke: "var(--theme-b)", "stroke-width": "3.2", "stroke-linejoin": "round" });
      var pChlA = sv("path", { d: makePath(absChlA), fill: "none", stroke: "var(--accent)", "stroke-width": "2.8", "stroke-linejoin": "round" });
      var pChlB = sv("path", { d: makePath(absChlB), fill: "none", stroke: "var(--theme-c)", "stroke-width": "2.6", "stroke-dasharray": "7 4", "stroke-linejoin": "round" });
      var pCar = sv("path", { d: makePath(absCar), fill: "none", stroke: "var(--theme-d)", "stroke-width": "2.7", "stroke-dasharray": "2.5 3.5", "stroke-linecap": "round" });
      svg.appendChild(actArea);
      svg.appendChild(pCar);
      svg.appendChild(pChlB);
      svg.appendChild(pChlA);
      svg.appendChild(pAct);

      // Cursor elements
      var curLine = sv("line", { x1: px(t0Nm), y1: Y0, x2: px(t0Nm), y2: 244, stroke: "var(--ink)", "stroke-width": "1.6", "stroke-dasharray": "4 3" });
      var dotCar = sv("circle", { r: 4.5, fill: "var(--theme-d)", stroke: "var(--surface)", "stroke-width": "1.5" });
      var dotChlB = sv("circle", { r: 4.5, fill: "var(--theme-c)", stroke: "var(--surface)", "stroke-width": "1.5" });
      var dotChlA = sv("circle", { r: 4.5, fill: "var(--accent)", stroke: "var(--surface)", "stroke-width": "1.5" });
      var dotAct = sv("circle", { r: 5.2, fill: "var(--theme-b)", stroke: "var(--surface)", "stroke-width": "1.6" });
      var tagRect = sv("rect", { y: 4, width: 64, height: 18, rx: 3, fill: "var(--ink)" });
      var tagTxt = sv("text", { y: 17, "text-anchor": "middle", class: "ps-mono", fill: "var(--surface)" });
      // Override svg text fill via inline style for dark/light contrast inside tagRect
      tagTxt.setAttribute("style", "fill:var(--surface);font-weight:700");

      svg.appendChild(curLine);
      svg.appendChild(dotCar);
      svg.appendChild(dotChlB);
      svg.appendChild(dotChlA);
      svg.appendChild(dotAct);
      svg.appendChild(tagRect);
      svg.appendChild(tagTxt);
      stage.appendChild(svg);

      // Legend under SVG
      var leg = el("ul", { class: "wl-legend" }, [
        el("li", {}, [el("span", { class: "ps-sw", style: "border-top:3px solid var(--accent)" }), t(T.chlAShort)]),
        el("li", {}, [el("span", { class: "ps-sw", style: "border-top:3px dashed var(--theme-c)" }), t(T.chlBShort)]),
        el("li", {}, [el("span", { class: "ps-sw", style: "border-top:3px dotted var(--theme-d)" }), t(T.carShort)]),
        el("li", {}, [el("span", { class: "ps-sw", style: "border-top:3.5px solid var(--theme-b)" }), t(T.actShort)])
      ]);
      stage.appendChild(leg);

      // Panel: slider + presets + checkboxes + readout + status + more + exam
      var slWrap = el("div", { class: "ps-sl" });
      var slVal = el("span", { class: "ps-sl-v" });
      var slHdr = el("div", { class: "ps-sl-h" }, [el("label", { for: "ps-wl-range", text: t(T.wlLbl) }), slVal]);
      var slInp = el("input", { id: "ps-wl-range", type: "range", min: "400", max: "700", step: "1", value: String(t0Nm), "aria-label": t(T.wlLbl) });
      slWrap.appendChild(slHdr);
      slWrap.appendChild(slInp);
      panel.appendChild(slWrap);

      var preRow = el("div", { class: "ps-row" }, [
        el("button", { type: "button", class: "ps-btn ps-chip", text: t(T.bBlue), onClick: function () { setNm(435); } }),
        el("button", { type: "button", class: "ps-btn ps-chip", text: t(T.bGreen), onClick: function () { setNm(540); } }),
        el("button", { type: "button", class: "ps-btn ps-chip", text: t(T.bRed), onClick: function () { setNm(660); } })
      ]);
      panel.appendChild(preRow);

      var chkGrid = el("div", { class: "ps-checks" });
      var seriesDefs = [
        { k: "chlA", lbl: T.chlA, style: "border-top:3px solid var(--accent)" },
        { k: "chlB", lbl: T.chlB, style: "border-top:3px dashed var(--theme-c)" },
        { k: "car", lbl: T.car, style: "border-top:3px dotted var(--theme-d)" },
        { k: "action", lbl: T.action, style: "border-top:3.5px solid var(--theme-b)" }
      ];
      seriesDefs.forEach(function (sd) {
        var inp = el("input", { type: "checkbox" });
        inp.checked = !!t0Show[sd.k];
        inp.addEventListener("change", function () {
          t0Show[sd.k] = inp.checked;
          update();
        });
        chkGrid.appendChild(el("label", { class: "ps-chk" }, [
          inp,
          el("span", { class: "ps-sw", style: sd.style }),
          el("span", { text: t(sd.lbl) })
        ]));
      });
      panel.appendChild(chkGrid);

      var kv = el("div", { class: "ps-kv", "aria-live": "polite" });
      panel.appendChild(kv);

      var msg = el("div", { class: "ps-status", "aria-live": "polite" });
      panel.appendChild(msg);

      var det = el("details", {}, [
        el("summary", { text: t(T.more) }),
        el("p", { text: t(T.specMore) })
      ]);
      panel.appendChild(det);

      var ex = el("div", { class: "wl-exam" }, [
        el("strong", { text: t(T.exam) + ": " }),
        t(T.specExam)
      ]);
      panel.appendChild(ex);

      function bandName(nm) {
        for (var i = 0; i < WL_BANDS.length; i++) {
          if (nm <= WL_BANDS[i].b) return t(T[WL_BANDS[i].name]);
        }
        return t(T.cRed);
      }

      function setNm(v) {
        t0Nm = clamp(Math.round(v), 400, 700);
        slInp.value = String(t0Nm);
        update();
      }

      function update() {
        var a = Math.round(absChlA(t0Nm));
        var b = Math.round(absChlB(t0Nm));
        var c = Math.round(absCar(t0Nm));
        var r = Math.round(actRate(t0Nm));
        var cx = f1(px(t0Nm));

        slVal.textContent = t0Nm + " nm · " + bandName(t0Nm);
        curLine.setAttribute("x1", cx);
        curLine.setAttribute("x2", cx);

        var tx = clamp(cx, X0 + 34, X1 - 34);
        tagRect.setAttribute("x", f1(tx - 32));
        tagTxt.setAttribute("x", f1(tx));
        tagTxt.textContent = t0Nm + " nm";

        pChlA.style.display = t0Show.chlA ? "" : "none";
        pChlB.style.display = t0Show.chlB ? "" : "none";
        pCar.style.display = t0Show.car ? "" : "none";
        pAct.style.display = t0Show.action ? "" : "none";
        actArea.style.display = t0Show.action ? "" : "none";

        dotChlA.style.display = t0Show.chlA ? "" : "none";
        dotChlB.style.display = t0Show.chlB ? "" : "none";
        dotCar.style.display = t0Show.car ? "" : "none";
        dotAct.style.display = t0Show.action ? "" : "none";

        dotChlA.setAttribute("cx", cx); dotChlA.setAttribute("cy", f1(py(a)));
        dotChlB.setAttribute("cx", cx); dotChlB.setAttribute("cy", f1(py(b)));
        dotCar.setAttribute("cx", cx); dotCar.setAttribute("cy", f1(py(c)));
        dotAct.setAttribute("cx", cx); dotAct.setAttribute("cy", f1(py(r)));

        kv.innerHTML = "";
        if (t0Show.chlA) kv.appendChild(el("div", { class: "ps-kvi" }, [el("span", { text: t(T.chlAShort) }), el("b", { text: a + "%" })]));
        if (t0Show.chlB) kv.appendChild(el("div", { class: "ps-kvi" }, [el("span", { text: t(T.chlBShort) }), el("b", { text: b + "%" })]));
        if (t0Show.car) kv.appendChild(el("div", { class: "ps-kvi" }, [el("span", { text: t(T.carShort) }), el("b", { text: c + "%" })]));
        if (t0Show.action) kv.appendChild(el("div", { class: "ps-kvi" }, [el("span", { text: t(T.actShort) }), el("b", { text: r + "%" })]));

        var msgKey = "specMsgEdge", cls = "ps-status";
        if (t0Nm >= 410 && t0Nm <= 490) { msgKey = "specMsgVioletBlue"; cls = "ps-status is-good"; }
        else if (t0Nm > 490 && t0Nm <= 565) { msgKey = "specMsgGreen"; cls = "ps-status is-warn"; }
        else if (t0Nm > 565 && t0Nm <= 625) { msgKey = "specMsgYellowOrange"; cls = "ps-status"; }
        else if (t0Nm > 625 && t0Nm <= 680) { msgKey = "specMsgRed"; cls = "ps-status is-good"; }
        msg.className = cls;
        msg.innerHTML = t(T[msgKey]);
      }

      slInp.addEventListener("input", function () { setNm(Number(slInp.value)); });

      // Pointer drag on SVG
      var dragging = false;
      function nmFromEvent(e) {
        if (typeof svg.getBoundingClientRect !== "function") return null;
        var rect = svg.getBoundingClientRect();
        if (!rect || !rect.width) return null;
        var sx = ((e.clientX - rect.left) / rect.width) * 460;
        return 400 + ((sx - X0) / (X1 - X0)) * 300;
      }
      svg.addEventListener("pointerdown", function (e) {
        dragging = true;
        if (svg.setPointerCapture && e.pointerId != null) { try { svg.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ } }
        var v = nmFromEvent(e);
        if (v != null) setNm(v);
      });
      function onMove(e) {
        if (!dragging) return;
        var v = nmFromEvent(e);
        if (v != null) setNm(v);
      }
      function onUp() { dragging = false; }
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
      winCleanups.push(function () {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
      });

      svg.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          var step = e.shiftKey ? 1 : 5;
          setNm(t0Nm + (e.key === "ArrowRight" ? step : -step));
        }
      });

      update();
    }

    function buildTab0Chrom() {
      var OY = 242;
      var PX_PER_MM = 1.95; // 100 mm -> 195 px -> y = 47
      function yOf(mm) { return f1(OY - mm * PX_PER_MM); }

      var svg = sv("svg", {
        viewBox: "0 0 460 296",
        class: "ps-drag",
        role: "img",
        "aria-label": t(T.chromAria)
      });

      // Tank backdrop + strip
      svg.appendChild(sv("rect", { x: 102, y: 18, width: 124, height: 264, rx: 4, fill: "var(--surface-2)", stroke: "var(--line-strong)", "stroke-width": "1.5" }));
      svg.appendChild(sv("rect", { x: 114, y: 26, width: 100, height: 246, fill: "var(--surface)", stroke: "var(--ink-2)", "stroke-width": "1.4" }));
      // Solvent reservoir at bottom
      svg.appendChild(sv("rect", { x: 103, y: 252, width: 122, height: 29, fill: "var(--accent-soft)", "fill-opacity": "0.7" }));

      // Origin line (pencil)
      svg.appendChild(sv("line", { x1: 114, y1: OY, x2: 214, y2: OY, stroke: "var(--muted)", "stroke-width": "1.6", "stroke-dasharray": "4 3" }));
      svg.appendChild(sv("text", { x: 96, y: OY + 4, "text-anchor": "end", class: "ps-muted", text: t(T.origin) }));

      // Solvent front line
      var sfLine = sv("line", { x1: 114, x2: 214, stroke: "var(--accent)", "stroke-width": "2" });
      var sfTxt = sv("text", { x: 96, "text-anchor": "end", class: "ps-bold", text: t(T.solFront) });
      sfTxt.setAttribute("style", "fill:var(--accent-ink)");
      svg.appendChild(sfLine);
      svg.appendChild(sfTxt);

      // Origin pigment spot
      svg.appendChild(sv("ellipse", { cx: 164, cy: OY, rx: 14, ry: 3.5, fill: "var(--ink-2)", "fill-opacity": "0.35" }));

      // Pigment bands (clickable)
      var bandEls = {};
      BANDS.forEach(function (b) {
        var g = sv("g", { cursor: "pointer" });
        var elBand = sv("rect", {
          x: 126, width: 76, height: 14, rx: 7,
          fill: b.col, "fill-opacity": "0.88", stroke: "var(--ink)", "stroke-width": "1"
        });
        var elLbl = sv("text", { x: 164, "text-anchor": "middle", class: "ps-bold", text: t(b.short) });
        elLbl.setAttribute("style", "font-size:11.5px;fill:var(--ink);paint-order:stroke;stroke:var(--surface);stroke-width:3px;stroke-linejoin:round");
        g.appendChild(elBand);
        g.appendChild(elLbl);
        g.addEventListener("click", function (e) {
          e.stopPropagation();
          t0Band = b.id;
          t0Ruler = f1(b.rf * t0Sf);
          rulInp.value = String(t0Ruler);
          update();
        });
        svg.appendChild(g);
        bandEls[b.id] = { rect: elBand, lbl: elLbl };
      });

      // Millimetre ruler (x = 238..280)
      svg.appendChild(sv("rect", { x: 238, y: 40, width: 42, height: OY - 40 + 8, rx: 2, fill: "var(--surface-2)", stroke: "var(--line-strong)", "stroke-width": "1.2" }));
      for (var mm = 0; mm <= 100; mm += 5) {
        var yy = yOf(mm), major = mm % 10 === 0;
        svg.appendChild(sv("line", { x1: 238, y1: yy, x2: major ? 254 : 246, y2: yy, stroke: "var(--ink-2)", "stroke-width": major ? "1.3" : "0.9" }));
        if (mm % 20 === 0) {
          svg.appendChild(sv("text", { x: 257, y: yy + 4, class: "ps-mono ps-muted", text: String(mm) }));
        }
      }
      svg.appendChild(sv("text", { x: 259, y: 31, "text-anchor": "middle", class: "ps-mono ps-muted", text: "mm" }));

      // Interactive caliper / ruler pointer
      var calLine = sv("line", { x1: 118, x2: 282, stroke: "var(--ink)", "stroke-width": "1.8", "stroke-dasharray": "4 2" });
      var calKnob = sv("polygon", { fill: "var(--accent)", stroke: "var(--ink)", "stroke-width": "1" });
      svg.appendChild(calLine);
      svg.appendChild(calKnob);

      // Right-hand calculation box inside SVG
      svg.appendChild(sv("rect", { x: 294, y: 46, width: 158, height: 184, rx: 4, fill: "var(--surface)", stroke: "var(--line-strong)", "stroke-width": "1.3" }));
      var svgCalcTitle = sv("text", { x: 306, y: 68, class: "ps-bold", text: "Rf" });
      var svgCalcLine1 = sv("text", { x: 306, y: 94, class: "ps-mono" });
      var svgCalcLine2 = sv("text", { x: 306, y: 116, class: "ps-mono" });
      var svgCalcEq = sv("line", { x1: 306, y1: 128, x2: 440, y2: 128, stroke: "var(--line-strong)", "stroke-width": "1.2" });
      var svgCalcRes = sv("text", { x: 306, y: 152, class: "ps-bold ps-mono" });
      svgCalcRes.setAttribute("style", "font-size:15px;fill:var(--accent-ink)");
      var svgBandHit = sv("text", { x: 306, y: 184, class: "ps-bold" });
      var svgBandSub = sv("text", { x: 306, y: 206, class: "ps-muted" });
      svg.appendChild(svgCalcTitle);
      svg.appendChild(svgCalcLine1);
      svg.appendChild(svgCalcLine2);
      svg.appendChild(svgCalcEq);
      svg.appendChild(svgCalcRes);
      svg.appendChild(svgBandHit);
      svg.appendChild(svgBandSub);
      stage.appendChild(svg);

      // Legend
      var leg = el("ul", { class: "wl-legend" }, BANDS.map(function (b) {
        return el("li", {}, [el("span", { class: "ps-dot", style: "background:" + b.col }), t(T[b.lbl])]);
      }));
      stage.appendChild(leg);

      // Panel: band buttons + sliders + live box + more + exam
      var bandGrid = el("div", { class: "ps-bands" });
      var bandBtns = {};
      BANDS.forEach(function (b) {
        var btn = el("button", {
          type: "button",
          class: "ps-btn ps-band",
          "aria-pressed": t0Band === b.id ? "true" : "false",
          onClick: function () {
            t0Band = b.id;
            t0Ruler = f1(b.rf * t0Sf);
            rulInp.value = String(t0Ruler);
            update();
          }
        }, [
          el("span", { class: "ps-dot", style: "background:" + b.col }),
          el("span", { text: t(T[b.lbl]) })
        ]);
        bandGrid.appendChild(btn);
        bandBtns[b.id] = btn;
      });
      panel.appendChild(el("div", { class: "ps-note", text: t(T.pigBands) }));
      panel.appendChild(bandGrid);

      // Ruler slider
      var rulVal = el("span", { class: "ps-sl-v" });
      var rulInp = el("input", { id: "ps-rul-range", type: "range", min: "0", max: String(t0Sf), step: "0.5", value: String(t0Ruler), "aria-label": t(T.rulerPos) });
      panel.appendChild(el("div", { class: "ps-sl" }, [
        el("div", { class: "ps-sl-h" }, [el("label", { for: "ps-rul-range", text: t(T.rulerPos) }), rulVal]),
        rulInp
      ]));

      // Solvent front slider
      var sfVal = el("span", { class: "ps-sl-v" });
      var sfInp = el("input", { id: "ps-sf-range", type: "range", min: "60", max: "100", step: "1", value: String(t0Sf), "aria-label": t(T.sfCtrl) });
      panel.appendChild(el("div", { class: "ps-sl" }, [
        el("div", { class: "ps-sl-h" }, [el("label", { for: "ps-sf-range", text: t(T.sfCtrl) }), sfVal]),
        sfInp
      ]));

      var rfBox = el("div", { class: "ps-rf", "aria-live": "polite" });
      panel.appendChild(rfBox);

      var msg = el("div", { class: "ps-status", "aria-live": "polite" });
      panel.appendChild(msg);

      panel.appendChild(el("details", {}, [
        el("summary", { text: t(T.more) }),
        el("p", { text: t(T.chromMore) })
      ]));
      panel.appendChild(el("div", { class: "wl-exam" }, [
        el("strong", { text: t(T.exam) + ": " }),
        t(T.chromExam)
      ]));

      function update() {
        t0Ruler = clamp(t0Ruler, 0, t0Sf);
        rulInp.max = String(t0Sf);
        rulInp.value = String(t0Ruler);

        var sfY = yOf(t0Sf);
        sfLine.setAttribute("y1", sfY);
        sfLine.setAttribute("y2", sfY);
        sfTxt.setAttribute("y", f1(sfY + 4));

        // Update bands
        var hit = null;
        BANDS.forEach(function (b) {
          var dist = b.rf * t0Sf;
          var by = yOf(dist);
          var selected = Math.abs(t0Ruler - dist) <= 3.5;
          if (selected) hit = b;
          bandEls[b.id].rect.setAttribute("y", f1(by - 7));
          bandEls[b.id].rect.setAttribute("stroke-width", selected ? "2.4" : "1");
          bandEls[b.id].lbl.setAttribute("y", f1(by + 4));
          bandBtns[b.id].setAttribute("aria-pressed", selected ? "true" : "false");
        });
        t0Band = hit ? hit.id : null;

        var calY = yOf(t0Ruler);
        calLine.setAttribute("y1", calY);
        calLine.setAttribute("y2", calY);
        calKnob.setAttribute("points", "282," + calY + " 291," + (calY - 5) + " 291," + (calY + 5));

        var rfCalc = t0Sf > 0 ? t0Ruler / t0Sf : 0;
        rulVal.textContent = f1(t0Ruler).toFixed(1) + " mm";
        sfVal.textContent = t0Sf + " mm";

        svgCalcTitle.textContent = "Rf = d / sf";
        svgCalcLine1.textContent = "d  = " + f1(t0Ruler).toFixed(1) + " mm";
        svgCalcLine2.textContent = "sf = " + t0Sf.toFixed(1) + " mm";
        svgCalcRes.textContent = "Rf = " + f2(rfCalc);
        svgBandHit.textContent = hit ? t(hit.short) : "—";
        svgBandSub.textContent = hit ? ("Rf ≈ " + hit.rf.toFixed(2)) : (t0Ruler === 0 ? t(T.origin) : "");

        rfBox.innerHTML =
          t(T.rfDist) + ": <b>" + f1(t0Ruler).toFixed(1) + " mm</b> ÷ " +
          t(T.rfFront) + ": <b>" + t0Sf + " mm</b> = <b>Rf " + f2(rfCalc) + "</b>";

        if (hit) {
          msg.className = "ps-status is-c";
          msg.innerHTML = t(T[hit.desc]);
        } else {
          msg.className = "ps-status";
          msg.innerHTML = t(T.bandDescManual);
        }
      }

      rulInp.addEventListener("input", function () {
        t0Ruler = Number(rulInp.value);
        update();
      });
      sfInp.addEventListener("input", function () {
        var oldSf = t0Sf;
        t0Sf = Number(sfInp.value);
        if (t0Band) {
          var b = BANDS.filter(function (x) { return x.id === t0Band; })[0];
          if (b) t0Ruler = f1(b.rf * t0Sf);
        } else if (oldSf > 0) {
          t0Ruler = f1((t0Ruler / oldSf) * t0Sf);
        }
        update();
      });

      // Drag ruler directly on SVG strip/ruler
      var dragging = false;
      function mmFromEvent(e) {
        if (typeof svg.getBoundingClientRect !== "function") return null;
        var rect = svg.getBoundingClientRect();
        if (!rect || !rect.height) return null;
        var sy = ((e.clientY - rect.top) / rect.height) * 296;
        return clamp((OY - sy) / PX_PER_MM, 0, t0Sf);
      }
      svg.addEventListener("pointerdown", function (e) {
        dragging = true;
        if (svg.setPointerCapture && e.pointerId != null) { try { svg.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ } }
        var mm = mmFromEvent(e);
        if (mm != null) { t0Ruler = f1(mm); update(); }
      });
      function onMove(e) {
        if (!dragging) return;
        var mm = mmFromEvent(e);
        if (mm != null) { t0Ruler = f1(mm); update(); }
      }
      function onUp() { dragging = false; }
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
      winCleanups.push(function () {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
      });

      update();
    }

    /* ================================================================
       TAB 1: Limiting Factors & CO2 Enrichment
       ================================================================ */
    function buildTab1() {
      var X0 = 196, X1 = 444, Y0 = 26, Y1 = 238;
      function px(Lval) { return X0 + (Lval / 100) * (X1 - X0); }
      function py(Rval) { return Y1 - (Rval / 100) * (Y1 - Y0); }

      var svg = sv("svg", {
        viewBox: "0 0 460 296",
        class: "ps-drag",
        role: "img",
        "aria-label": t(T.limAria)
      });

      // --- Left: Aquatic plant apparatus (x: 8..148) ---
      svg.appendChild(sv("rect", { x: 8, y: 14, width: 140, height: 268, rx: 4, fill: "var(--surface-2)", stroke: "var(--line)", "stroke-width": "1.2" }));
      // Lamp
      svg.appendChild(sv("rect", { x: 14, y: 112, width: 16, height: 34, rx: 3, fill: "var(--ink-2)" }));
      svg.appendChild(sv("path", { d: "M30 116 L44 106 V152 L30 142 Z", fill: "var(--c-sulfur)", stroke: "var(--ink-2)", "stroke-width": "1.2" }));
      var raysG = sv("g");
      [112, 129, 146].forEach(function (ry, idx) {
        raysG.appendChild(sv("line", {
          x1: 46, y1: ry, x2: 72, y2: ry + (idx - 1) * 8,
          stroke: "var(--c-sulfur)", "stroke-width": "2.4", "stroke-linecap": "round", "stroke-dasharray": "4 3"
        }));
      });
      svg.appendChild(raysG);

      // Water bath beaker
      svg.appendChild(sv("rect", { x: 58, y: 74, width: 82, height: 170, rx: 3, fill: "var(--accent-soft)", "fill-opacity": "0.55", stroke: "var(--ink-2)", "stroke-width": "1.6" }));
      // Funnel + collection tube
      svg.appendChild(sv("polygon", { points: "68,188 124,188 102,118 90,118", fill: "var(--surface)", "fill-opacity": "0.55", stroke: "var(--ink-2)", "stroke-width": "1.2" }));
      svg.appendChild(sv("rect", { x: 89, y: 34, width: 14, height: 84, rx: 2, fill: "var(--surface)", "fill-opacity": "0.75", stroke: "var(--ink-2)", "stroke-width": "1.2" }));
      var gasHead = sv("rect", { x: 90, y: 35, width: 12, height: 16, fill: "var(--surface-2)" });
      svg.appendChild(gasHead);

      // Pondweed sprig
      svg.appendChild(sv("path", {
        d: "M96 236 V150 M96 222 L84 210 M96 222 L108 210 M96 202 L82 188 M96 202 L110 188 M96 182 L84 168 M96 182 L108 168 M96 162 L88 152 M96 162 L104 152",
        fill: "none", stroke: "var(--theme-c)", "stroke-width": "2.6", "stroke-linecap": "round"
      }));

      // Rising O2 bubbles
      var bubbleEls = bubbles.map(function (b) {
        var c = sv("circle", { r: b.r, fill: "var(--surface)", stroke: "var(--accent)", "stroke-width": "1.2" });
        svg.appendChild(c);
        return c;
      });

      // Thermometer on beaker right
      svg.appendChild(sv("rect", { x: 129, y: 84, width: 7, height: 140, rx: 3.5, fill: "var(--surface)", stroke: "var(--ink-2)", "stroke-width": "1" }));
      var thermFill = sv("rect", { x: 130.5, width: 4, rx: 2, fill: "var(--accent)" });
      svg.appendChild(thermFill);
      var thermTxt = sv("text", { x: 132, y: 240, "text-anchor": "middle", class: "ps-mono" });
      thermTxt.setAttribute("style", "font-size:11px;font-weight:700");
      svg.appendChild(thermTxt);

      var appLabel = sv("text", { x: 78, y: 264, "text-anchor": "middle", class: "ps-bold ps-mono" });
      var appDenat = sv("text", { x: 78, y: 278, "text-anchor": "middle", class: "ps-bold" });
      appDenat.setAttribute("style", "fill:var(--bad);font-size:11.5px");
      svg.appendChild(appLabel);
      svg.appendChild(appDenat);

      // --- Right: Rate vs Light Intensity graph (x: 196..444) ---
      svg.appendChild(sv("rect", { x: X0, y: Y0, width: X1 - X0, height: Y1 - Y0, fill: "var(--surface)" }));
      [0, 25, 50, 75, 100].forEach(function (v) {
        var yy = f1(py(v)), xx = f1(px(v));
        svg.appendChild(sv("line", { x1: X0, y1: yy, x2: X1, y2: yy, stroke: "var(--line)", "stroke-width": v === 0 ? "1.4" : "1" }));
        svg.appendChild(sv("line", { x1: xx, y1: Y0, x2: xx, y2: Y1, stroke: "var(--line)", "stroke-width": v === 0 ? "1.4" : "1" }));
        svg.appendChild(sv("text", { x: X0 - 6, y: yy + 4, "text-anchor": "end", class: "ps-mono ps-muted", text: String(v) }));
        svg.appendChild(sv("text", { x: xx, y: Y1 + 17, "text-anchor": "middle", class: "ps-mono ps-muted", text: String(v) }));
      });
      svg.appendChild(sv("path", { d: "M" + X0 + " " + Y0 + " V" + Y1 + " H" + X1, fill: "none", stroke: "var(--ink)", "stroke-width": "1.6" }));
      svg.appendChild(sv("text", { x: (X0 + X1) / 2, y: 282, "text-anchor": "middle", class: "ps-bold", text: t(T.axLight) }));
      svg.appendChild(sv("text", {
        x: 164, y: (Y0 + Y1) / 2, "text-anchor": "middle",
        transform: "rotate(-90 164 " + ((Y0 + Y1) / 2) + ")", class: "ps-bold", text: t(T.axRate)
      }));

      // Reference curve (0.12% CO2, 29 °C)
      var refD = "", Lstep;
      for (Lstep = 0; Lstep <= 100; Lstep += 2) {
        var rr = calcRate(Lstep, 0.12, 29).rate;
        refD += (Lstep === 0 ? "M" : " L") + f1(px(Lstep)) + " " + f1(py(rr));
      }
      svg.appendChild(sv("path", { d: refD, fill: "none", stroke: "var(--muted)", "stroke-width": "2.2", "stroke-dasharray": "6 4" }));
      svg.appendChild(sv("text", { x: X1, y: 18, "text-anchor": "end", class: "ps-muted", text: t(T.refCurve) }));

      // Current curve
      var curPath = sv("path", { fill: "none", stroke: "var(--theme-c)", "stroke-width": "3.2", "stroke-linejoin": "round" });
      var crossV = sv("line", { stroke: "var(--ink-2)", "stroke-width": "1.2", "stroke-dasharray": "4 3" });
      var crossH = sv("line", { stroke: "var(--ink-2)", "stroke-width": "1.2", "stroke-dasharray": "4 3" });
      var opDot = sv("circle", { r: 6, fill: "var(--theme-c)", stroke: "var(--surface)", "stroke-width": "2" });
      var opLbl = sv("text", { class: "ps-bold ps-mono" });
      opLbl.setAttribute("style", "paint-order:stroke;stroke:var(--surface);stroke-width:3.5px;stroke-linejoin:round");

      svg.appendChild(crossV);
      svg.appendChild(crossH);
      svg.appendChild(curPath);
      svg.appendChild(opDot);
      svg.appendChild(opLbl);
      stage.appendChild(svg);

      var leg = el("ul", { class: "wl-legend" }, [
        el("li", {}, [el("span", { class: "ps-sw", style: "border-top:3.2px solid var(--theme-c)" }), t(T.curCurve)]),
        el("li", {}, [el("span", { class: "ps-sw", style: "border-top:2.4px dashed var(--muted)" }), t(T.refCurve)]),
        el("li", {}, [el("span", { class: "ps-dot", style: "background:var(--theme-c)" }), t(T.opPoint)])
      ]);
      stage.appendChild(leg);

      // Controls in panel
      var topRow = el("div", { class: "ps-row" });
      var bPlay = el("button", {
        type: "button", class: "ps-btn",
        onClick: function () { playing = !playing; syncPlay(); kick(); }
      });
      var bReset = el("button", {
        type: "button", class: "ps-btn", text: "↺ " + t(T.reset),
        onClick: function () {
          t1Light = 50; t1Co2 = 0.04; t1Temp = 22;
          lInp.value = "50"; cInp.value = "0.04"; tInp.value = "22";
          update();
        }
      });
      topRow.appendChild(bPlay);
      topRow.appendChild(bReset);
      panel.appendChild(topRow);

      function syncPlay() {
        bPlay.textContent = playing ? ("⏸ " + t(T.pause)) : ("▶ " + t(T.play));
      }

      // Light slider
      var lVal = el("span", { class: "ps-sl-v" });
      var lInp = el("input", { id: "ps-light", type: "range", min: "0", max: "100", step: "1", value: String(t1Light), "aria-label": t(T.lightLbl) });
      panel.appendChild(el("div", { class: "ps-sl" }, [
        el("div", { class: "ps-sl-h" }, [el("label", { for: "ps-light", text: t(T.lightLbl) }), lVal]),
        lInp
      ]));

      // CO2 slider + 0.04% / 0.12% quick buttons
      var cVal = el("span", { class: "ps-sl-v" });
      var cInp = el("input", { id: "ps-co2", type: "range", min: "0", max: "0.16", step: "0.005", value: String(t1Co2), "aria-label": t(T.co2Lbl) });
      var bAmb = el("button", { type: "button", class: "ps-btn ps-chip", text: t(T.ambBtn), onClick: function () { t1Co2 = 0.04; cInp.value = "0.04"; update(); } });
      var bEnr = el("button", { type: "button", class: "ps-btn ps-chip", text: t(T.enrBtn), onClick: function () { t1Co2 = 0.12; cInp.value = "0.12"; update(); } });
      panel.appendChild(el("div", { class: "ps-sl" }, [
        el("div", { class: "ps-sl-h" }, [el("label", { for: "ps-co2", text: t(T.co2Lbl) }), cVal]),
        cInp,
        el("div", { class: "ps-row" }, [bAmb, bEnr])
      ]));

      // Temperature slider
      var tVal = el("span", { class: "ps-sl-v" });
      var tInp = el("input", { id: "ps-temp", type: "range", min: "5", max: "45", step: "1", value: String(t1Temp), "aria-label": t(T.tempLbl) });
      panel.appendChild(el("div", { class: "ps-sl" }, [
        el("div", { class: "ps-sl-h" }, [el("label", { for: "ps-temp", text: t(T.tempLbl) }), tVal]),
        tInp
      ]));

      var statusEl = el("div", { class: "ps-status", "aria-live": "polite" });
      panel.appendChild(statusEl);

      panel.appendChild(el("details", {}, [
        el("summary", { text: t(T.more) }),
        el("p", { text: t(T.limMore) })
      ]));
      panel.appendChild(el("div", { class: "wl-exam", html: t(T.limExam) }));

      var curRateObj = calcRate(t1Light, t1Co2, t1Temp);

      function renderBubbles() {
        var rFrac = curRateObj.rate / 100;
        var activeN = rFrac <= 0.01 ? 0 : Math.max(2, Math.round(rFrac * bubbles.length));
        bubbleEls.forEach(function (be, idx) {
          if (idx >= activeN) { be.style.display = "none"; return; }
          be.style.display = "";
          var b = bubbles[idx];
          var by = 160 - b.yFrac * 106; // rises from y=160 up to y=54
          be.setAttribute("cx", f1(96 + b.xOff * (by > 118 ? 0.8 : 0.25)));
          be.setAttribute("cy", f1(by));
        });
        gasHead.setAttribute("height", f1(8 + rFrac * 22));
      }

      function update() {
        curRateObj = calcRate(t1Light, t1Co2, t1Temp);
        var rate = Math.round(curRateObj.rate);
        var denaturing = t1Temp > 38;

        lVal.textContent = t1Light + " a.u.";
        cVal.textContent = t1Co2.toFixed(2) + "%";
        tVal.textContent = t1Temp + " °C";
        bAmb.setAttribute("aria-pressed", Math.abs(t1Co2 - 0.04) < 0.003 ? "true" : "false");
        bEnr.setAttribute("aria-pressed", Math.abs(t1Co2 - 0.12) < 0.003 ? "true" : "false");

        // Lamp rays
        raysG.setAttribute("opacity", t1Light === 0 ? "0.08" : String(f1(0.2 + 0.8 * (t1Light / 100))));

        // Thermometer
        var thH = clamp(((t1Temp - 5) / 40) * 124 + 8, 8, 132);
        thermFill.setAttribute("y", f1(220 - thH));
        thermFill.setAttribute("height", f1(thH));
        thermFill.setAttribute("fill", denaturing ? "var(--bad)" : "var(--accent)");
        thermTxt.textContent = t1Temp + "°C";

        appLabel.textContent = t(T.o2Rate) + ": " + rate + "%";
        appDenat.textContent = denaturing ? t(T.denatTag) : "";

        // Current curve
        var d = "", xL;
        for (xL = 0; xL <= 100; xL += 2) {
          d += (xL === 0 ? "M" : " L") + f1(px(xL)) + " " + f1(py(calcRate(xL, t1Co2, t1Temp).rate));
        }
        curPath.setAttribute("d", d);
        var curveCol = denaturing ? "var(--bad)" : "var(--theme-c)";
        curPath.setAttribute("stroke", curveCol);
        opDot.setAttribute("fill", curveCol);

        var ox = f1(px(t1Light)), oy = f1(py(curRateObj.rate));
        crossV.setAttribute("x1", ox); crossV.setAttribute("y1", oy); crossV.setAttribute("x2", ox); crossV.setAttribute("y2", Y1);
        crossH.setAttribute("x1", X0); crossH.setAttribute("y1", oy); crossH.setAttribute("x2", ox); crossH.setAttribute("y2", oy);
        opDot.setAttribute("cx", ox); opDot.setAttribute("cy", oy);
        var lx = clamp(ox + 10, X0 + 8, X1 - 74), ly = clamp(oy - 10, Y0 + 16, Y1 - 10);
        opLbl.setAttribute("x", f1(lx));
        opLbl.setAttribute("y", f1(ly));
        opLbl.textContent = "(" + t1Light + ", " + rate + "%)";

        // Identify limiting factor explicitly
        var msgKey, cls = "ps-status is-warn";
        if (t1Light <= 0) { msgKey = "limZeroL"; cls = "ps-status is-bad"; }
        else if (t1Co2 <= 0) { msgKey = "limZeroC"; cls = "ps-status is-bad"; }
        else if (denaturing) { msgKey = "limDenat"; cls = "ps-status is-bad"; }
        else {
          var fl = curRateObj.fl, fc = curRateObj.fc, ft = curRateObj.ft;
          if (fl <= fc && fl <= ft && fl < 0.92) msgKey = "limLight";
          else if (fc <= ft && fc < 0.92) msgKey = "limCo2";
          else if (ft < 0.94) msgKey = (t1Temp > 29 ? "limTempHigh" : "limTemp");
          else { msgKey = "limOpt"; cls = "ps-status is-good"; }
        }
        statusEl.className = cls;
        statusEl.innerHTML = "<div><b>" + t(T.rateLbl) + ": " + rate + "%</b></div><div>" + t(T[msgKey]) + "</div>";
        renderBubbles();
      }

      lInp.addEventListener("input", function () { t1Light = Number(lInp.value); update(); });
      cInp.addEventListener("input", function () { t1Co2 = Number(cInp.value); update(); });
      tInp.addEventListener("input", function () { t1Temp = Number(tInp.value); update(); });

      // Drag on graph area to set light intensity
      var dragging = false;
      function lightFromEvent(e) {
        if (typeof svg.getBoundingClientRect !== "function") return null;
        var rect = svg.getBoundingClientRect();
        if (!rect || !rect.width) return null;
        var sx = ((e.clientX - rect.left) / rect.width) * 460;
        if (sx < X0 - 15) return null;
        return clamp(Math.round(((sx - X0) / (X1 - X0)) * 100), 0, 100);
      }
      svg.addEventListener("pointerdown", function (e) {
        var lv = lightFromEvent(e);
        if (lv == null) return;
        dragging = true;
        if (svg.setPointerCapture && e.pointerId != null) { try { svg.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ } }
        t1Light = lv; lInp.value = String(lv); update();
      });
      function onMove(e) {
        if (!dragging) return;
        var lv = lightFromEvent(e);
        if (lv != null) { t1Light = lv; lInp.value = String(lv); update(); }
      }
      function onUp() { dragging = false; }
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
      winCleanups.push(function () {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
      });

      tabTick = function (dt) {
        var speed = 0.25 + 0.95 * (curRateObj.rate / 100);
        if (curRateObj.rate > 0.5) {
          bubbles.forEach(function (b) {
            b.yFrac = (b.yFrac + dt * speed) % 1;
          });
        }
        renderBubbles();
      };

      syncPlay();
      update();
    }

    /* ================================================================
       TAB 2 (AHL): Photophosphorylation & Calvin Cycle Interdependence
       ================================================================ */
    function buildTab2() {
      var svg = sv("svg", {
        viewBox: "0 0 460 296",
        role: "img",
        "aria-label": t(T.calAria)
      });

      // Defs arrowhead
      var defs = sv("defs");
      function addMarker(id, fill) {
        var mk = sv("marker", { id: id, viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "6", markerHeight: "6", orient: "auto-start-reverse" });
        mk.appendChild(sv("path", { d: "M 0 1.5 L 9 5 L 0 8.5 z", fill: fill }));
        defs.appendChild(mk);
      }
      addMarker("ps-arr-ink", "var(--ink-2)");
      addMarker("ps-arr-acc", "var(--accent)");
      addMarker("ps-arr-c", "var(--theme-c)");
      addMarker("ps-arr-ahl", "var(--ahl)");
      svg.appendChild(defs);

      // --- Left Compartment: Thylakoid (x: 8..224, y: 10..286) ---
      svg.appendChild(sv("rect", { x: 8, y: 10, width: 216, height: 276, rx: 6, fill: "var(--theme-c-soft)", "fill-opacity": "0.35", stroke: "var(--theme-c)", "stroke-width": "1.6" }));
      var thyHdr = sv("text", { x: 116, y: 27, "text-anchor": "middle", class: "ps-bold", text: t(T.thyHead) });
      thyHdr.setAttribute("style", "font-size:12px");
      svg.appendChild(thyHdr);

      // Thylakoid lumen box (y: 158..258)
      svg.appendChild(sv("rect", { x: 16, y: 158, width: 200, height: 98, rx: 5, fill: "var(--surface)", stroke: "var(--line-strong)", "stroke-width": "1.3" }));
      svg.appendChild(sv("text", { x: 24, y: 248, class: "ps-muted", text: t(T.lumen) }));

      // Membrane band (y: 104..154)
      svg.appendChild(sv("rect", { x: 16, y: 104, width: 200, height: 48, rx: 4, fill: "var(--warn-soft)", "fill-opacity": "0.6", stroke: "var(--warn)", "stroke-width": "1.2" }));

      // Sunlight rays (kept clear of badges)
      var sunG = sv("g");
      sunG.appendChild(sv("path", { d: "M38 40 L38 96", stroke: "var(--c-sulfur)", "stroke-width": "3", "stroke-dasharray": "5 3", "marker-end": "url(#ps-arr-ink)" }));
      sunG.appendChild(sv("path", { d: "M136 40 L136 96", stroke: "var(--c-sulfur)", "stroke-width": "3", "stroke-dasharray": "5 3", "marker-end": "url(#ps-arr-ink)" }));
      sunG.appendChild(sv("text", { x: 24, y: 54, "text-anchor": "middle", class: "ps-bold ps-mono", text: "hν" }));
      sunG.appendChild(sv("text", { x: 122, y: 54, "text-anchor": "middle", class: "ps-bold ps-mono", text: "hν" }));
      svg.appendChild(sunG);

      // PSII (x: 22..60)
      var ps2Box = sv("rect", { x: 22, y: 98, width: 38, height: 58, rx: 5, fill: "var(--theme-c)", stroke: "var(--ink)", "stroke-width": "1.2" });
      var ps2Txt = sv("text", { x: 41, y: 132, "text-anchor": "middle", class: "ps-bold", text: "PSII" });
      ps2Txt.setAttribute("style", "fill:var(--on-accent)");
      svg.appendChild(ps2Box); svg.appendChild(ps2Txt);

      // ETC carriers (x: 68..118)
      var etcG = sv("g");
      etcG.appendChild(sv("line", { x1: 60, y1: 124, x2: 126, y2: 124, stroke: "var(--ink-2)", "stroke-width": "2" }));
      [76, 92, 108].forEach(function (cx) {
        etcG.appendChild(sv("circle", { cx: cx, cy: 124, r: 6.2, fill: "var(--surface)", stroke: "var(--accent)", "stroke-width": "1.8" }));
      });
      etcG.appendChild(sv("text", { x: 92, y: 112, "text-anchor": "middle", class: "ps-mono", text: "ETC" }));
      // H+ pumping arrow into lumen
      etcG.appendChild(sv("path", { d: "M92 132 V170", stroke: "var(--ahl)", "stroke-width": "2.4", "marker-end": "url(#ps-arr-ahl)" }));
      var pumpTxt = sv("text", { x: 106, y: 170, class: "ps-mono ps-bold", text: "H⁺" });
      pumpTxt.setAttribute("style", "fill:var(--ahl)");
      etcG.appendChild(pumpTxt);
      svg.appendChild(etcG);

      // PSI (x: 126..164)
      var ps1Box = sv("rect", { x: 126, y: 98, width: 38, height: 58, rx: 5, fill: "var(--accent)", stroke: "var(--ink)", "stroke-width": "1.2" });
      var ps1Txt = sv("text", { x: 145, y: 132, "text-anchor": "middle", class: "ps-bold", text: "PSI" });
      ps1Txt.setAttribute("style", "fill:var(--on-accent)");
      svg.appendChild(ps1Box); svg.appendChild(ps1Txt);

      // Cyclic return arc (clear of hν rays)
      var cyclicPath = sv("path", {
        d: "M148 98 C148 70, 92 70, 92 114",
        fill: "none", stroke: "var(--theme-d)", "stroke-width": "2.4", "stroke-dasharray": "5 3", "marker-end": "url(#ps-arr-ink)"
      });
      svg.appendChild(cyclicPath);

      // NADP+ -> Reduced NADP at PSI top-right (x: 144..220, y: 40..62)
      var nadpG = sv("g");
      nadpG.appendChild(sv("path", { d: "M154 96 L166 64", fill: "none", stroke: "var(--ahl)", "stroke-width": "2.2", "marker-end": "url(#ps-arr-ahl)" }));
      nadpG.appendChild(sv("rect", { x: 142, y: 40, width: 78, height: 22, rx: 3, fill: "var(--ahl-soft)", stroke: "var(--ahl)", "stroke-width": "1.2" }));
      var nadpTxt = sv("text", { x: 181, y: 55, "text-anchor": "middle", class: "ps-bold", text: "Red. NADP" });
      nadpTxt.setAttribute("style", "font-size:11px;fill:var(--ahl)");
      nadpG.appendChild(nadpTxt);
      svg.appendChild(nadpG);

      // ATP synthase (x: 176..208)
      svg.appendChild(sv("rect", { x: 176, y: 100, width: 32, height: 54, rx: 6, fill: "var(--warn)", stroke: "var(--ink)", "stroke-width": "1.2" }));
      svg.appendChild(sv("path", { d: "M192 172 V92", stroke: "var(--ahl)", "stroke-width": "2.4", "marker-end": "url(#ps-arr-ahl)" }));
      svg.appendChild(sv("text", { x: 192, y: 184, "text-anchor": "middle", class: "ps-mono ps-bold", text: "H⁺" }));
      var atpBadge = sv("g");
      atpBadge.appendChild(sv("rect", { x: 168, y: 70, width: 48, height: 20, rx: 3, fill: "var(--warn-soft)", stroke: "var(--warn)", "stroke-width": "1.2" }));
      var atpTxt = sv("text", { x: 192, y: 84, "text-anchor": "middle", class: "ps-bold ps-mono", text: "ATP" });
      atpTxt.setAttribute("style", "fill:var(--warn)");
      atpBadge.appendChild(atpTxt);
      svg.appendChild(atpBadge);

      var atpSynLbl = sv("text", { x: 184, y: 204, "text-anchor": "middle", class: "ps-muted", text: t(T.atpSyn) });
      atpSynLbl.setAttribute("style", "font-size:10.5px");
      svg.appendChild(atpSynLbl);

      // Photolysis inside lumen (left side x: 22..146)
      var photoG = sv("g");
      var photoTxt = sv("text", { x: 22, y: 194, class: "ps-bold", text: "H₂O → ½O₂ + 2H⁺ + 2e⁻" });
      photoTxt.setAttribute("style", "font-size:11px");
      photoG.appendChild(photoTxt);
      photoG.appendChild(sv("path", { d: "M41 178 V159", stroke: "var(--theme-c)", "stroke-width": "2", "marker-end": "url(#ps-arr-c)" }));
      photoG.appendChild(sv("circle", { cx: 32, cy: 215, r: 6.5, fill: "var(--surface)", stroke: "var(--theme-c)", "stroke-width": "1.6" }));
      var o2Txt = sv("text", { x: 43, y: 219, class: "ps-mono ps-bold", text: "O₂ ↑" });
      o2Txt.setAttribute("style", "fill:var(--theme-c)");
      photoG.appendChild(o2Txt);
      svg.appendChild(photoG);

      // Animated electron dots & H+ dots
      var eDots = [0, 1, 2].map(function () {
        var c = sv("circle", { r: 4, fill: "var(--c-sulfur)", stroke: "var(--ink)", "stroke-width": "1" });
        svg.appendChild(c);
        return c;
      });
      var hDots = [0, 1, 2, 3].map(function () {
        var c = sv("circle", { r: 3.5, fill: "var(--ahl)" });
        svg.appendChild(c);
        return c;
      });

      // Thylakoid status overlay banner when stalled or dark
      var thyBanner = sv("g");
      thyBanner.appendChild(sv("rect", { x: 18, y: 259, width: 196, height: 21, rx: 3, fill: "var(--bad-soft)", stroke: "var(--bad)", "stroke-width": "1.2" }));
      var thyBanTxt = sv("text", { x: 116, y: 274, "text-anchor": "middle", class: "ps-bold" });
      thyBanTxt.setAttribute("style", "font-size:10.5px;fill:var(--bad)");
      thyBanner.appendChild(thyBanTxt);
      svg.appendChild(thyBanner);

      // --- Coupling Arrows between Thylakoid & Stroma (x: 224..250) ---
      var coupFwd = sv("path", { d: "M220 74 H252", stroke: "var(--theme-c)", "stroke-width": "3", "marker-end": "url(#ps-arr-c)" });
      var coupRet = sv("path", { d: "M252 216 H220", stroke: "var(--ink-2)", "stroke-width": "2.4", "stroke-dasharray": "4 3", "marker-end": "url(#ps-arr-ink)" });
      var coupRetLabel = sv("text", { x: 236, y: 238, "text-anchor": "middle", class: "ps-mono ps-muted", text: "ADP, NADP⁺" });
      coupRetLabel.setAttribute("style", "font-size:10px");
      var coupX = sv("text", { x: 236, y: 222, "text-anchor": "middle", class: "ps-bold", text: "✕" });
      coupX.setAttribute("style", "fill:var(--bad);font-size:18px");
      svg.appendChild(coupFwd);
      svg.appendChild(coupRet);
      svg.appendChild(coupRetLabel);
      svg.appendChild(coupX);

      // --- Right Compartment: Stroma / Calvin Cycle (x: 248..452) ---
      svg.appendChild(sv("rect", { x: 248, y: 10, width: 204, height: 276, rx: 6, fill: "var(--ahl-soft)", "fill-opacity": "0.28", stroke: "var(--ahl)", "stroke-width": "1.6" }));
      var strHdr = sv("text", { x: 350, y: 27, "text-anchor": "middle", class: "ps-bold", text: t(T.strHead) });
      strHdr.setAttribute("style", "font-size:12px");
      svg.appendChild(strHdr);

      // Cycle arcs: RuBP(350,74) -> GP(406,170) -> TP(294,170) -> RuBP(350,74)
      var arcFix = sv("path", { d: "M386 84 Q420 112 414 150", fill: "none", stroke: "var(--theme-d)", "stroke-width": "2.8", "marker-end": "url(#ps-arr-ink)" });
      var arcRed = sv("path", { d: "M376 188 Q350 202 324 188", fill: "none", stroke: "var(--good)", "stroke-width": "2.8", "marker-end": "url(#ps-arr-ink)" });
      var arcReg = sv("path", { d: "M286 150 Q280 112 314 84", fill: "none", stroke: "var(--accent)", "stroke-width": "2.8", "marker-end": "url(#ps-arr-ink)" });
      svg.appendChild(arcFix);
      svg.appendChild(arcRed);
      svg.appendChild(arcReg);

      // CO2 + Rubisco input
      var co2InG = sv("g");
      co2InG.appendChild(sv("path", { d: "M438 56 L406 98", stroke: "var(--ink-2)", "stroke-width": "2", "marker-end": "url(#ps-arr-ink)" }));
      co2InG.appendChild(sv("text", { x: 438, y: 50, "text-anchor": "end", class: "ps-bold", text: "CO₂" }));
      svg.appendChild(co2InG);
      var rubTxt = sv("text", { x: 422, y: 122, "text-anchor": "middle", class: "ps-bold", text: "Rubisco" });
      rubTxt.setAttribute("style", "font-size:11.5px");
      svg.appendChild(rubTxt);
      var noCo2Ban = sv("text", { x: 412, y: 98, "text-anchor": "middle", class: "ps-bold", text: "✕ " + t(T.noCo2Tag) });
      noCo2Ban.setAttribute("style", "fill:var(--bad);font-size:11px;paint-order:stroke;stroke:var(--surface);stroke-width:3px");
      svg.appendChild(noCo2Ban);

      // Reduction inputs (ATP + Red NADP) & Regeneration ATP
      var redFeedTxt = sv("text", { x: 350, y: 214, "text-anchor": "middle", class: "ps-mono ps-bold", text: "ATP + Red. NADP" });
      redFeedTxt.setAttribute("style", "font-size:11px;fill:var(--ahl)");
      svg.appendChild(redFeedTxt);
      var regFeedTxt = sv("text", { x: 274, y: 108, "text-anchor": "middle", class: "ps-mono ps-bold", text: "ATP" });
      regFeedTxt.setAttribute("style", "font-size:11px;fill:var(--warn)");
      svg.appendChild(regFeedTxt);

      // Glucose exit
      var glucG = sv("g");
      glucG.appendChild(sv("path", { d: "M294 192 L294 244", stroke: "var(--good)", "stroke-width": "2.4", "marker-end": "url(#ps-arr-ink)" }));
      var glucTxt = sv("text", { x: 350, y: 266, "text-anchor": "middle", class: "ps-bold", text: t(T.glucoseOut) });
      glucTxt.setAttribute("style", "font-size:11.5px");
      svg.appendChild(glucG);
      svg.appendChild(glucTxt);

      // 3 Cycle Node Boxes
      function makeNode(cx, cy, label, fillVar) {
        var g = sv("g");
        var rect = sv("rect", { x: cx - 40, y: cy - 16, width: 80, height: 32, rx: 5, fill: "var(--surface)", stroke: fillVar, "stroke-width": "2.4" });
        var barBg = sv("rect", { x: cx - 34, y: cy + 6, width: 68, height: 5, rx: 2, fill: "var(--surface-2)" });
        var barFg = sv("rect", { x: cx - 34, y: cy + 6, width: 34, height: 5, rx: 2, fill: fillVar });
        var tx = sv("text", { x: cx, y: cy + 1, "text-anchor": "middle", class: "ps-bold", text: label });
        tx.setAttribute("style", "font-size:12px");
        g.appendChild(rect); g.appendChild(barBg); g.appendChild(barFg); g.appendChild(tx);
        svg.appendChild(g);
        return { rect: rect, bar: barFg };
      }
      var nodeRubp = makeNode(350, 74, "RuBP (5C)", "var(--accent)");
      var nodeGp = makeNode(406, 170, "2× GP (3C)", "var(--theme-d)");
      var nodeTp = makeNode(294, 170, "2× TP (3C)", "var(--good)");

      // Cycle pulse circle
      var cycPulse = sv("circle", { r: 4.5, fill: "var(--ahl)", stroke: "var(--surface)", "stroke-width": "1.2" });
      svg.appendChild(cycPulse);
      stage.appendChild(svg);

      // Legend
      var leg = el("ul", { class: "wl-legend" }, [
        el("li", {}, [el("span", { class: "ps-dot", style: "background:var(--c-sulfur)" }), t(T.legElec)]),
        el("li", {}, [el("span", { class: "ps-dot", style: "background:var(--ahl)" }), t(T.legProton)]),
        el("li", {}, [el("span", { class: "ps-sw", style: "border-top:2.5px dashed var(--theme-d)" }), t(T.legCyclic)])
      ]);
      stage.appendChild(leg);

      // Panel controls
      var topRow = el("div", { class: "ps-row" });
      var bPlay = el("button", { type: "button", class: "ps-btn", onClick: function () { playing = !playing; syncPlay(); kick(); } });
      var bReset = el("button", {
        type: "button", class: "ps-btn", text: "↺ " + t(T.reset),
        onClick: function () {
          t2Mode = "noncyclic"; t2Light = true; t2Co2 = true;
          updateControls();
        }
      });
      topRow.appendChild(bPlay);
      topRow.appendChild(bReset);
      panel.appendChild(topRow);

      function syncPlay() {
        bPlay.textContent = playing ? ("⏸ " + t(T.pause)) : ("▶ " + t(T.play));
      }

      // Photophosphorylation mode segmented toggle
      var modeSeg = el("div", { class: "ps-seg" });
      var bNon = el("button", {
        type: "button", class: "ps-btn",
        text: t(T.nonCyclic),
        onClick: function () { t2Mode = "noncyclic"; updateControls(); }
      });
      var bCyc = el("button", {
        type: "button", class: "ps-btn",
        text: t(T.cyclic),
        onClick: function () { t2Mode = "cyclic"; updateControls(); }
      });
      modeSeg.appendChild(bNon);
      modeSeg.appendChild(bCyc);
      panel.appendChild(modeSeg);

      // Interdependence Light & CO2 ON/OFF switches
      var expSeg = el("div", { class: "ps-seg" });
      var bLight = el("button", {
        type: "button", class: "ps-btn", "data-tone": "good",
        onClick: function () { t2Light = !t2Light; updateControls(); }
      });
      var bCo2 = el("button", {
        type: "button", class: "ps-btn", "data-tone": "c",
        onClick: function () { t2Co2 = !t2Co2; updateControls(); }
      });
      expSeg.appendChild(bLight);
      expSeg.appendChild(bCo2);
      panel.appendChild(expSeg);

      // Relative Pool Bars (RuBP, GP, TP, ATP, Reduced NADP)
      var poolDefs = [
        { k: "rubp", lbl: T.pRubp, col: "var(--accent)" },
        { k: "gp", lbl: T.pGp, col: "var(--theme-d)" },
        { k: "tp", lbl: T.pTp, col: "var(--good)" },
        { k: "atp", lbl: T.pAtp, col: "var(--warn)" },
        { k: "nadph", lbl: T.pNadph, col: "var(--ahl)" }
      ];
      var poolEls = {};
      var poolsBox = el("div", { class: "ps-pools", "aria-live": "polite" });
      poolDefs.forEach(function (pd) {
        var barFill = el("i", { style: "background:" + pd.col + ";width:" + Math.round(pools[pd.k]) + "%" });
        var valTxt = el("span", { class: "ps-pool-val", text: Math.round(pools[pd.k]) + "%" });
        poolsBox.appendChild(el("div", { class: "ps-pool" }, [
          el("span", { class: "ps-pool-name", text: t(pd.lbl) }),
          el("div", { class: "ps-bar" }, [barFill]),
          valTxt
        ]));
        poolEls[pd.k] = { fill: barFill, val: valTxt };
      });
      panel.appendChild(poolsBox);

      var statusEl = el("div", { class: "ps-status", "aria-live": "polite" });
      panel.appendChild(statusEl);

      panel.appendChild(el("details", {}, [
        el("summary", { text: t(T.more) }),
        el("p", { text: t(T.calMore) })
      ]));
      panel.appendChild(el("div", { class: "wl-exam", html: t(T.calExam) }));

      var targ = computeTargets(t2Light, t2Co2, t2Mode);

      function applyPoolsToDom() {
        poolDefs.forEach(function (pd) {
          var v = clamp(Math.round(pools[pd.k]), 0, 100);
          poolEls[pd.k].fill.style.width = v + "%";
          poolEls[pd.k].val.textContent = v + "%";
        });
        nodeRubp.bar.setAttribute("width", f1((pools.rubp / 100) * 68));
        nodeGp.bar.setAttribute("width", f1((pools.gp / 100) * 68));
        nodeTp.bar.setAttribute("width", f1((pools.tp / 100) * 68));
      }

      function renderAnim(tm) {
        var flow = targ.etcFlow;
        if (!t2Light || flow <= 0.01) {
          eDots.forEach(function (ed) { ed.style.display = "none"; });
          hDots.forEach(function (hd) { hd.style.display = "none"; });
        } else {
          eDots.forEach(function (ed, idx) {
            ed.style.display = "";
            var u = ((tm * 0.45 * flow + idx / 3) % 1);
            var ex, ey;
            if (t2Mode === "cyclic") {
              if (u < 0.55) {
                var a = u / 0.55;
                ex = 148 - a * 56;
                ey = 124 - Math.sin(Math.PI * a) * 44;
              } else {
                var b = (u - 0.55) / 0.45;
                ex = 92 + b * 56;
                ey = 124;
              }
            } else {
              if (u < 0.72) {
                ex = 41 + (u / 0.72) * 104;
                ey = 124;
              } else {
                var c = (u - 0.72) / 0.28;
                ex = 145 + c * 21;
                ey = 124 - c * 60;
              }
            }
            ed.setAttribute("cx", f1(ex));
            ed.setAttribute("cy", f1(ey));
          });
          hDots.forEach(function (hd, idx) {
            hd.style.display = "";
            if (targ.atpMade) {
              var u = ((tm * 0.5 + idx / 4) % 1);
              hd.setAttribute("cx", f1(192 + (idx % 2 === 0 ? -3 : 3)));
              hd.setAttribute("cy", f1(172 - u * 80));
            } else {
              hd.setAttribute("cx", f1(105 + idx * 20));
              hd.setAttribute("cy", f1(210 + (idx % 2) * 12));
            }
          });
        }

        var cycRate = targ.fixation * targ.reduction;
        if (cycRate > 0.2) {
          cycPulse.style.display = "";
          var cu = (tm * 0.35) % 1;
          var ang = -Math.PI / 2 + cu * Math.PI * 2;
          cycPulse.setAttribute("cx", f1(350 + Math.cos(ang) * 58));
          cycPulse.setAttribute("cy", f1(136 + Math.sin(ang) * 52));
        } else {
          cycPulse.style.display = "none";
        }
      }

      function updateControls() {
        targ = computeTargets(t2Light, t2Co2, t2Mode);

        bNon.setAttribute("aria-pressed", t2Mode === "noncyclic" ? "true" : "false");
        bCyc.setAttribute("aria-pressed", t2Mode === "cyclic" ? "true" : "false");
        bLight.setAttribute("aria-pressed", t2Light ? "true" : "false");
        bLight.textContent = t(T.lightSwitch) + ": " + t(t2Light ? T.on : T.off);
        bCo2.setAttribute("aria-pressed", t2Co2 ? "true" : "false");
        bCo2.textContent = t(T.co2Switch) + ": " + t(t2Co2 ? T.on : T.off);

        // SVG visual states
        sunG.setAttribute("opacity", t2Light ? "1" : "0.14");
        ps2Box.setAttribute("opacity", t2Mode === "cyclic" ? "0.35" : (t2Light ? "1" : "0.55"));
        photoG.setAttribute("opacity", (t2Light && t2Mode === "noncyclic" && t2Co2) ? "1" : (t2Light && t2Mode === "noncyclic" ? "0.35" : "0.18"));
        cyclicPath.style.display = t2Mode === "cyclic" ? "" : "none";
        nadpG.setAttribute("opacity", (t2Light && t2Mode === "noncyclic") ? "1" : "0.22");
        atpBadge.setAttribute("opacity", t2Light ? "1" : "0.25");

        co2InG.setAttribute("opacity", t2Co2 ? "1" : "0.2");
        noCo2Ban.style.display = t2Co2 ? "none" : "";
        arcFix.setAttribute("opacity", targ.fixation > 0.1 ? "1" : "0.25");
        arcRed.setAttribute("opacity", targ.reduction > 0.1 ? "1" : "0.25");
        arcReg.setAttribute("opacity", targ.regen > 0.1 ? "1" : "0.25");
        glucG.setAttribute("opacity", (targ.reduction > 0.5 && t2Co2) ? "1" : "0.22");

        coupFwd.setAttribute("opacity", t2Light ? "1" : "0.2");
        var retBlocked = !t2Co2 || !t2Light || t2Mode === "cyclic";
        coupRet.setAttribute("opacity", retBlocked ? "0.28" : "1");
        coupX.style.display = (t2Light && !t2Co2) ? "" : "none";

        if (!t2Light) {
          thyBanner.style.display = "";
          thyBanTxt.textContent = t(T.noLightTag);
        } else if (!t2Co2) {
          thyBanner.style.display = "";
          thyBanTxt.textContent = t(T.stalledTag);
        } else {
          thyBanner.style.display = "none";
        }

        var msgKey = "msgSteady", cls = "ps-status is-good";
        if (targ.key === "bothOff") { msgKey = "msgBothOff"; cls = "ps-status is-bad"; }
        else if (targ.key === "dark") { msgKey = "msgDark"; cls = "ps-status is-warn"; }
        else if (targ.key === "noCo2") { msgKey = "msgNoCo2"; cls = "ps-status is-bad"; }
        else if (targ.key === "cyclic") { msgKey = "msgCyclic"; cls = "ps-status is-ahl"; }
        statusEl.className = cls;
        statusEl.innerHTML = t(T[msgKey]);

        pools.rubp = targ.rubp; pools.gp = targ.gp; pools.tp = targ.tp;
        pools.atp = targ.atp; pools.nadph = targ.nadph;
        applyPoolsToDom();
        renderAnim(simTime);
      }

      tabTick = function () {
        renderAnim(simTime);
      };

      syncPlay();
      updateControls();
    }

    /* ================================================================
       Animation loop, IntersectionObserver & cleanup
       ================================================================ */
    function needsLoop() {
      return curTab === 1 || curTab === 2;
    }

    function kick() {
      if (dead || !visible || !playing || !needsLoop() || raf) return;
      lastTs = 0;
      if (typeof requestAnimationFrame === "function") {
        raf = requestAnimationFrame(frame);
      }
    }

    function frame(ts) {
      raf = 0;
      if (dead || !visible || !playing || !needsLoop()) return;
      var dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
      lastTs = ts;
      simTime += dt;
      if (typeof tabTick === "function") tabTick(dt);
      if (typeof requestAnimationFrame === "function") {
        raf = requestAnimationFrame(frame);
      }
    }

    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(function (entries) {
        visible = entries && entries.length ? entries[entries.length - 1].isIntersecting : true;
        if (visible) kick();
      }, { threshold: 0.05 });
      io.observe(root);
    }

    buildTab();
    kick();

    return function cleanup() {
      dead = true;
      if (raf && typeof cancelAnimationFrame === "function") {
        cancelAnimationFrame(raf);
      }
      raf = 0;
      if (io) {
        io.disconnect();
        io = null;
      }
      clearWinListeners();
    };
  }

  if (typeof window !== "undefined" && window.IB && typeof window.IB.registerWidget === "function") {
    window.IB.registerWidget("photosynthesis", {
      title: L("Photosynthesis lab", "光合成ラボ", "光合作用實驗室", "광합성 실습실"),
      mount: mount
    });
  }
})();
