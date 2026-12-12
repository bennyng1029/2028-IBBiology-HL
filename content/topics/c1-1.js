/* C1.1 Enzymes and metabolism — IB Biology (first assessment 2025). Original explanations; see docs/syllabus-c.md for the guide statements. */
(function () {
  var L = function (en, ja, zh) { return { en: en, ja: ja, zh: zh }; };

  var EA_PROFILE_EN =
    '<figure><svg viewBox="0 0 380 220" width="100%" role="img" aria-label="Reaction energy profile with and without an enzyme" style="max-width:500px">' +
    '<defs><marker id="c11-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ink-2,#364254)"/></marker></defs>' +
    '<line x1="48" y1="185" x2="358" y2="185" stroke="var(--ink,#101826)" stroke-width="1.5" marker-end="url(#c11-arr)"/>' +
    '<line x1="48" y1="185" x2="48" y2="18" stroke="var(--ink,#101826)" stroke-width="1.5" marker-end="url(#c11-arr)"/>' +
    '<text x="16" y="102" fill="var(--ink,#101826)" font-size="11" text-anchor="middle" transform="rotate(-90 16 102)">Energy</text>' +
    '<text x="204" y="208" fill="var(--ink,#101826)" font-size="11" text-anchor="middle">Progress of reaction</text>' +
    '<g stroke="var(--line-strong,#9FACBD)" stroke-width="1" stroke-dasharray="3 3">' +
    '<line x1="115" y1="110" x2="322" y2="110"/>' +
    '<line x1="255" y1="155" x2="322" y2="155"/>' +
    '<line x1="138" y1="28" x2="190" y2="28"/>' +
    '<line x1="190" y1="74" x2="250" y2="74"/>' +
    '</g>' +
    '<path d="M 60 110 L 115 110 C 148 110 156 28 190 28 C 224 28 238 155 275 155 L 336 155" fill="none" stroke="var(--bad,#B93227)" stroke-width="2.2" stroke-dasharray="6 3"/>' +
    '<path d="M 60 110 L 115 110 C 148 110 160 74 190 74 C 220 74 238 155 275 155 L 336 155" fill="none" stroke="var(--good,#14724A)" stroke-width="2.6"/>' +
    '<line x1="142" y1="108" x2="142" y2="30" stroke="var(--bad,#B93227)" stroke-width="1.6" marker-end="url(#c11-arr)"/>' +
    '<line x1="244" y1="108" x2="244" y2="76" stroke="var(--good,#14724A)" stroke-width="1.6" marker-end="url(#c11-arr)"/>' +
    '<line x1="308" y1="112" x2="308" y2="153" stroke="var(--accent,#0A6C7D)" stroke-width="1.6" marker-end="url(#c11-arr)"/>' +
    '<g font-size="10" fill="var(--ink,#101826)">' +
    '<text x="86" y="102" text-anchor="middle" font-weight="bold">Reactants</text>' +
    '<text x="306" y="171" text-anchor="middle" font-weight="bold">Products</text>' +
    '<text x="134" y="64" text-anchor="end" fill="var(--bad,#B93227)" font-weight="bold">E<tspan font-size="8" dy="2">a</tspan><tspan dy="-2"> (no enzyme)</tspan></text>' +
    '<text x="134" y="78" text-anchor="end" fill="var(--muted,#566376)">Higher barrier</text>' +
    '<text x="252" y="90" text-anchor="start" fill="var(--good,#14724A)" font-weight="bold">E<tspan font-size="8" dy="2">a</tspan><tspan dy="-2"> (with enzyme)</tspan></text>' +
    '<text x="252" y="103" text-anchor="start" fill="var(--muted,#566376)">Lowered transition state</text>' +
    '<text x="316" y="136" text-anchor="start" fill="var(--accent-ink,#075363)" font-weight="bold">ΔH</text>' +
    '<text x="316" y="148" text-anchor="start" fill="var(--muted,#566376)">Unchanged</text>' +
    '</g></svg>' +
    '<figcaption>Enzymes lower the activation energy (E<sub>a</sub>) by stabilising the transition state, without changing reactant energy, product energy, or ΔH.</figcaption></figure>';

  var EA_PROFILE_JA =
    '<figure><svg viewBox="0 0 380 220" width="100%" role="img" aria-label="酵素の有無による反応のエネルギー変化" style="max-width:500px">' +
    '<defs><marker id="c11-arr-ja" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ink-2,#364254)"/></marker></defs>' +
    '<line x1="48" y1="185" x2="358" y2="185" stroke="var(--ink,#101826)" stroke-width="1.5" marker-end="url(#c11-arr-ja)"/>' +
    '<line x1="48" y1="185" x2="48" y2="18" stroke="var(--ink,#101826)" stroke-width="1.5" marker-end="url(#c11-arr-ja)"/>' +
    '<text x="16" y="102" fill="var(--ink,#101826)" font-size="11" text-anchor="middle" transform="rotate(-90 16 102)">エネルギー</text>' +
    '<text x="204" y="208" fill="var(--ink,#101826)" font-size="11" text-anchor="middle">反応の進行</text>' +
    '<g stroke="var(--line-strong,#9FACBD)" stroke-width="1" stroke-dasharray="3 3">' +
    '<line x1="115" y1="110" x2="322" y2="110"/>' +
    '<line x1="255" y1="155" x2="322" y2="155"/>' +
    '<line x1="138" y1="28" x2="190" y2="28"/>' +
    '<line x1="190" y1="74" x2="250" y2="74"/>' +
    '</g>' +
    '<path d="M 60 110 L 115 110 C 148 110 156 28 190 28 C 224 28 238 155 275 155 L 336 155" fill="none" stroke="var(--bad,#B93227)" stroke-width="2.2" stroke-dasharray="6 3"/>' +
    '<path d="M 60 110 L 115 110 C 148 110 160 74 190 74 C 220 74 238 155 275 155 L 336 155" fill="none" stroke="var(--good,#14724A)" stroke-width="2.6"/>' +
    '<line x1="142" y1="108" x2="142" y2="30" stroke="var(--bad,#B93227)" stroke-width="1.6" marker-end="url(#c11-arr-ja)"/>' +
    '<line x1="244" y1="108" x2="244" y2="76" stroke="var(--good,#14724A)" stroke-width="1.6" marker-end="url(#c11-arr-ja)"/>' +
    '<line x1="308" y1="112" x2="308" y2="153" stroke="var(--accent,#0A6C7D)" stroke-width="1.6" marker-end="url(#c11-arr-ja)"/>' +
    '<g font-size="10" fill="var(--ink,#101826)">' +
    '<text x="86" y="102" text-anchor="middle" font-weight="bold">反応物</text>' +
    '<text x="306" y="171" text-anchor="middle" font-weight="bold">生成物</text>' +
    '<text x="134" y="64" text-anchor="end" fill="var(--bad,#B93227)" font-weight="bold">E<tspan font-size="8" dy="2">a</tspan><tspan dy="-2"> (酵素なし)</tspan></text>' +
    '<text x="134" y="78" text-anchor="end" fill="var(--muted,#566376)">高い障壁</text>' +
    '<text x="252" y="90" text-anchor="start" fill="var(--good,#14724A)" font-weight="bold">E<tspan font-size="8" dy="2">a</tspan><tspan dy="-2"> (酵素あり)</tspan></text>' +
    '<text x="252" y="103" text-anchor="start" fill="var(--muted,#566376)">遷移状態が低下</text>' +
    '<text x="316" y="136" text-anchor="start" fill="var(--accent-ink,#075363)" font-weight="bold">ΔH</text>' +
    '<text x="316" y="148" text-anchor="start" fill="var(--muted,#566376)">変化なし</text>' +
    '</g></svg>' +
    '<figcaption>酵素は遷移状態を安定化させて活性化エネルギー (E<sub>a</sub>) を下げるが、反応物や生成物のエネルギー、および ΔH は変えない。</figcaption></figure>';

  var EA_PROFILE_ZH =
    '<figure><svg viewBox="0 0 380 220" width="100%" role="img" aria-label="有酶與無酶反應的能量變化曲線" style="max-width:500px">' +
    '<defs><marker id="c11-arr-zh" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ink-2,#364254)"/></marker></defs>' +
    '<line x1="48" y1="185" x2="358" y2="185" stroke="var(--ink,#101826)" stroke-width="1.5" marker-end="url(#c11-arr-zh)"/>' +
    '<line x1="48" y1="185" x2="48" y2="18" stroke="var(--ink,#101826)" stroke-width="1.5" marker-end="url(#c11-arr-zh)"/>' +
    '<text x="16" y="102" fill="var(--ink,#101826)" font-size="11" text-anchor="middle" transform="rotate(-90 16 102)">能量</text>' +
    '<text x="204" y="208" fill="var(--ink,#101826)" font-size="11" text-anchor="middle">反應進程</text>' +
    '<g stroke="var(--line-strong,#9FACBD)" stroke-width="1" stroke-dasharray="3 3">' +
    '<line x1="115" y1="110" x2="322" y2="110"/>' +
    '<line x1="255" y1="155" x2="322" y2="155"/>' +
    '<line x1="138" y1="28" x2="190" y2="28"/>' +
    '<line x1="190" y1="74" x2="250" y2="74"/>' +
    '</g>' +
    '<path d="M 60 110 L 115 110 C 148 110 156 28 190 28 C 224 28 238 155 275 155 L 336 155" fill="none" stroke="var(--bad,#B93227)" stroke-width="2.2" stroke-dasharray="6 3"/>' +
    '<path d="M 60 110 L 115 110 C 148 110 160 74 190 74 C 220 74 238 155 275 155 L 336 155" fill="none" stroke="var(--good,#14724A)" stroke-width="2.6"/>' +
    '<line x1="142" y1="108" x2="142" y2="30" stroke="var(--bad,#B93227)" stroke-width="1.6" marker-end="url(#c11-arr-zh)"/>' +
    '<line x1="244" y1="108" x2="244" y2="76" stroke="var(--good,#14724A)" stroke-width="1.6" marker-end="url(#c11-arr-zh)"/>' +
    '<line x1="308" y1="112" x2="308" y2="153" stroke="var(--accent,#0A6C7D)" stroke-width="1.6" marker-end="url(#c11-arr-zh)"/>' +
    '<g font-size="10" fill="var(--ink,#101826)">' +
    '<text x="86" y="102" text-anchor="middle" font-weight="bold">反應物</text>' +
    '<text x="306" y="171" text-anchor="middle" font-weight="bold">生成物</text>' +
    '<text x="134" y="64" text-anchor="end" fill="var(--bad,#B93227)" font-weight="bold">E<tspan font-size="8" dy="2">a</tspan><tspan dy="-2"> (無酶)</tspan></text>' +
    '<text x="134" y="78" text-anchor="end" fill="var(--muted,#566376)">能障較高</text>' +
    '<text x="252" y="90" text-anchor="start" fill="var(--good,#14724A)" font-weight="bold">E<tspan font-size="8" dy="2">a</tspan><tspan dy="-2"> (有酶)</tspan></text>' +
    '<text x="252" y="103" text-anchor="start" fill="var(--muted,#566376)">過渡態能量較低</text>' +
    '<text x="316" y="136" text-anchor="start" fill="var(--accent-ink,#075363)" font-weight="bold">ΔH</text>' +
    '<text x="316" y="148" text-anchor="start" fill="var(--muted,#566376)">不變</text>' +
    '</g></svg>' +
    '<figcaption>酶透過穩定過渡態來降低活化能 (E<sub>a</sub>)，但不會改變反應物能量、生成物能量或整體能量變化 ΔH。</figcaption></figure>';

  var TEMP_GRAPH_EN =
    '<p>The graph shows the initial rate of starch hydrolysis catalysed by a bacterial amylase at different temperatures (illustrative data).</p>' +
    '<figure><svg viewBox="0 0 360 220" width="100%" role="img" aria-label="Initial rate of amylase activity against temperature" style="max-width:480px">' +
    '<g stroke="var(--line,#D3DAE5)" stroke-width="1">' +
    '<line x1="50" y1="145" x2="335" y2="145"/><line x1="50" y1="115" x2="335" y2="115"/>' +
    '<line x1="50" y1="85" x2="335" y2="85"/><line x1="50" y1="55" x2="335" y2="55"/>' +
    '<line x1="50" y1="25" x2="335" y2="25"/>' +
    '</g>' +
    '<line x1="50" y1="175" x2="340" y2="175" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
    '<line x1="50" y1="175" x2="50" y2="20" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
    '<g stroke="var(--line-strong,#9FACBD)" stroke-width="1">' +
    '<line x1="90" y1="175" x2="90" y2="180"/><line x1="130" y1="175" x2="130" y2="180"/>' +
    '<line x1="170" y1="175" x2="170" y2="180"/><line x1="210" y1="175" x2="210" y2="180"/>' +
    '<line x1="250" y1="175" x2="250" y2="180"/><line x1="290" y1="175" x2="290" y2="180"/>' +
    '<line x1="330" y1="175" x2="330" y2="180"/>' +
    '</g>' +
    '<g fill="var(--ink,#101826)" font-size="10" text-anchor="middle">' +
    '<text x="50" y="191">0</text><text x="90" y="191">10</text><text x="130" y="191">20</text>' +
    '<text x="170" y="191">30</text><text x="210" y="191">40</text><text x="250" y="191">50</text>' +
    '<text x="290" y="191">60</text><text x="330" y="191">70</text>' +
    '<text x="195" y="210" font-size="11">Temperature (°C)</text>' +
    '</g>' +
    '<g fill="var(--ink,#101826)" font-size="10" text-anchor="end">' +
    '<text x="43" y="179">0</text><text x="43" y="149">10</text><text x="43" y="119">20</text>' +
    '<text x="43" y="89">30</text><text x="43" y="59">40</text><text x="43" y="29">50</text>' +
    '</g>' +
    '<text x="14" y="98" fill="var(--ink,#101826)" font-size="10" text-anchor="middle" transform="rotate(-90 14 98)">Initial rate (mg min⁻¹)</text>' +
    '<polyline fill="none" stroke="var(--accent,#0A6C7D)" stroke-width="2.5" points="90,157 130,133 170,91 210,40 250,85 290,151 330,175"/>' +
    '<g fill="var(--accent,#0A6C7D)">' +
    '<circle cx="90" cy="157" r="3.5"/><circle cx="130" cy="133" r="3.5"/><circle cx="170" cy="91" r="3.5"/>' +
    '<circle cx="210" cy="40" r="3.5"/><circle cx="250" cy="85" r="3.5"/><circle cx="290" cy="151" r="3.5"/>' +
    '<circle cx="330" cy="175" r="3.5"/>' +
    '</g></svg>' +
    '<figcaption>Initial rate of starch hydrolysis (mg min<sup>−1</sup>) vs temperature (°C): 10 °C: 6; 20 °C: 14; 30 °C: 28; 40 °C: 45; 50 °C: 30; 60 °C: 8; 70 °C: 0.</figcaption></figure>';

  var TEMP_GRAPH_JA =
    '<p>グラフは、ある細菌のアミラーゼによるデンプン加水分解の初速度を温度ごとに示したものである (説明用のデータ)。</p>' +
    '<figure><svg viewBox="0 0 360 220" width="100%" role="img" aria-label="温度に対するアミラーゼの初速度" style="max-width:480px">' +
    '<g stroke="var(--line,#D3DAE5)" stroke-width="1">' +
    '<line x1="50" y1="145" x2="335" y2="145"/><line x1="50" y1="115" x2="335" y2="115"/>' +
    '<line x1="50" y1="85" x2="335" y2="85"/><line x1="50" y1="55" x2="335" y2="55"/>' +
    '<line x1="50" y1="25" x2="335" y2="25"/>' +
    '</g>' +
    '<line x1="50" y1="175" x2="340" y2="175" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
    '<line x1="50" y1="175" x2="50" y2="20" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
    '<g stroke="var(--line-strong,#9FACBD)" stroke-width="1">' +
    '<line x1="90" y1="175" x2="90" y2="180"/><line x1="130" y1="175" x2="130" y2="180"/>' +
    '<line x1="170" y1="175" x2="170" y2="180"/><line x1="210" y1="175" x2="210" y2="180"/>' +
    '<line x1="250" y1="175" x2="250" y2="180"/><line x1="290" y1="175" x2="290" y2="180"/>' +
    '<line x1="330" y1="175" x2="330" y2="180"/>' +
    '</g>' +
    '<g fill="var(--ink,#101826)" font-size="10" text-anchor="middle">' +
    '<text x="50" y="191">0</text><text x="90" y="191">10</text><text x="130" y="191">20</text>' +
    '<text x="170" y="191">30</text><text x="210" y="191">40</text><text x="250" y="191">50</text>' +
    '<text x="290" y="191">60</text><text x="330" y="191">70</text>' +
    '<text x="195" y="210" font-size="11">温度 (°C)</text>' +
    '</g>' +
    '<g fill="var(--ink,#101826)" font-size="10" text-anchor="end">' +
    '<text x="43" y="179">0</text><text x="43" y="149">10</text><text x="43" y="119">20</text>' +
    '<text x="43" y="89">30</text><text x="43" y="59">40</text><text x="43" y="29">50</text>' +
    '</g>' +
    '<text x="14" y="98" fill="var(--ink,#101826)" font-size="10" text-anchor="middle" transform="rotate(-90 14 98)">初速度 (mg min⁻¹)</text>' +
    '<polyline fill="none" stroke="var(--accent,#0A6C7D)" stroke-width="2.5" points="90,157 130,133 170,91 210,40 250,85 290,151 330,175"/>' +
    '<g fill="var(--accent,#0A6C7D)">' +
    '<circle cx="90" cy="157" r="3.5"/><circle cx="130" cy="133" r="3.5"/><circle cx="170" cy="91" r="3.5"/>' +
    '<circle cx="210" cy="40" r="3.5"/><circle cx="250" cy="85" r="3.5"/><circle cx="290" cy="151" r="3.5"/>' +
    '<circle cx="330" cy="175" r="3.5"/>' +
    '</g></svg>' +
    '<figcaption>デンプン加水分解の初速度 (mg min<sup>−1</sup>) と温度 (°C)。値：10 °C: 6、20 °C: 14、30 °C: 28、40 °C: 45、50 °C: 30、60 °C: 8、70 °C: 0。</figcaption></figure>';

  var TEMP_GRAPH_ZH =
    '<p>圖表顯示一種細菌澱粉酶在不同溫度下水解澱粉的初始速率 (示意數據)。</p>' +
    '<figure><svg viewBox="0 0 360 220" width="100%" role="img" aria-label="澱粉酶初始速率與溫度的關係圖" style="max-width:480px">' +
    '<g stroke="var(--line,#D3DAE5)" stroke-width="1">' +
    '<line x1="50" y1="145" x2="335" y2="145"/><line x1="50" y1="115" x2="335" y2="115"/>' +
    '<line x1="50" y1="85" x2="335" y2="85"/><line x1="50" y1="55" x2="335" y2="55"/>' +
    '<line x1="50" y1="25" x2="335" y2="25"/>' +
    '</g>' +
    '<line x1="50" y1="175" x2="340" y2="175" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
    '<line x1="50" y1="175" x2="50" y2="20" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
    '<g stroke="var(--line-strong,#9FACBD)" stroke-width="1">' +
    '<line x1="90" y1="175" x2="90" y2="180"/><line x1="130" y1="175" x2="130" y2="180"/>' +
    '<line x1="170" y1="175" x2="170" y2="180"/><line x1="210" y1="175" x2="210" y2="180"/>' +
    '<line x1="250" y1="175" x2="250" y2="180"/><line x1="290" y1="175" x2="290" y2="180"/>' +
    '<line x1="330" y1="175" x2="330" y2="180"/>' +
    '</g>' +
    '<g fill="var(--ink,#101826)" font-size="10" text-anchor="middle">' +
    '<text x="50" y="191">0</text><text x="90" y="191">10</text><text x="130" y="191">20</text>' +
    '<text x="170" y="191">30</text><text x="210" y="191">40</text><text x="250" y="191">50</text>' +
    '<text x="290" y="191">60</text><text x="330" y="191">70</text>' +
    '<text x="195" y="210" font-size="11">溫度 (°C)</text>' +
    '</g>' +
    '<g fill="var(--ink,#101826)" font-size="10" text-anchor="end">' +
    '<text x="43" y="179">0</text><text x="43" y="149">10</text><text x="43" y="119">20</text>' +
    '<text x="43" y="89">30</text><text x="43" y="59">40</text><text x="43" y="29">50</text>' +
    '</g>' +
    '<text x="14" y="98" fill="var(--ink,#101826)" font-size="10" text-anchor="middle" transform="rotate(-90 14 98)">初始速率 (mg min⁻¹)</text>' +
    '<polyline fill="none" stroke="var(--accent,#0A6C7D)" stroke-width="2.5" points="90,157 130,133 170,91 210,40 250,85 290,151 330,175"/>' +
    '<g fill="var(--accent,#0A6C7D)">' +
    '<circle cx="90" cy="157" r="3.5"/><circle cx="130" cy="133" r="3.5"/><circle cx="170" cy="91" r="3.5"/>' +
    '<circle cx="210" cy="40" r="3.5"/><circle cx="250" cy="85" r="3.5"/><circle cx="290" cy="151" r="3.5"/>' +
    '<circle cx="330" cy="175" r="3.5"/>' +
    '</g></svg>' +
    '<figcaption>澱粉水解初始速率 (mg min<sup>−1</sup>) 與溫度 (°C) 關係。數值：10 °C: 6；20 °C: 14；30 °C: 28；40 °C: 45；50 °C: 30；60 °C: 8；70 °C: 0。</figcaption></figure>';

  var INHIB_GRAPH_EN =
    '<p>The graph shows the initial rate of an enzyme-catalysed reaction across substrate concentrations with no inhibitor (curve X), with inhibitor 1 (curve Y), and with inhibitor 2 (curve Z). Enzyme concentration, temperature and pH were kept constant (illustrative data).</p>' +
    '<figure><svg viewBox="0 0 380 220" width="100%" role="img" aria-label="Initial enzyme reaction rate against substrate concentration with inhibitors" style="max-width:500px">' +
    '<g stroke="var(--line,#D3DAE5)" stroke-width="1">' +
    '<line x1="52" y1="145" x2="335" y2="145"/><line x1="52" y1="115" x2="335" y2="115"/>' +
    '<line x1="52" y1="85" x2="335" y2="85"/><line x1="52" y1="55" x2="335" y2="55"/>' +
    '<line x1="52" y1="25" x2="335" y2="25"/>' +
    '</g>' +
    '<line x1="52" y1="175" x2="338" y2="175" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
    '<line x1="52" y1="175" x2="52" y2="20" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
    '<g stroke="var(--line-strong,#9FACBD)" stroke-width="1">' +
    '<line x1="108" y1="175" x2="108" y2="180"/><line x1="164" y1="175" x2="164" y2="180"/>' +
    '<line x1="220" y1="175" x2="220" y2="180"/><line x1="276" y1="175" x2="276" y2="180"/>' +
    '<line x1="332" y1="175" x2="332" y2="180"/>' +
    '</g>' +
    '<g fill="var(--ink,#101826)" font-size="10" text-anchor="middle">' +
    '<text x="52" y="191">0</text><text x="108" y="191">30</text><text x="164" y="191">60</text>' +
    '<text x="220" y="191">90</text><text x="276" y="191">120</text><text x="332" y="191">150</text>' +
    '<text x="195" y="210" font-size="11">Substrate concentration [S] (mmol dm⁻³)</text>' +
    '</g>' +
    '<g fill="var(--ink,#101826)" font-size="10" text-anchor="end">' +
    '<text x="45" y="179">0</text><text x="45" y="149">20</text><text x="45" y="119">40</text>' +
    '<text x="45" y="89">60</text><text x="45" y="59">80</text><text x="45" y="29">100</text>' +
    '</g>' +
    '<text x="14" y="98" fill="var(--ink,#101826)" font-size="10" text-anchor="middle" transform="rotate(-90 14 98)">Initial rate (μmol min⁻¹)</text>' +
    '<polyline fill="none" stroke="var(--accent,#0A6C7D)" stroke-width="2.5" points="52,175 61.3,81.3 70.7,59.6 89.3,44.6 108,38.6 164,32.1 220,29.8 276,28.7 332,27.9"/>' +
    '<polyline fill="none" stroke="var(--warn,#8A5200)" stroke-width="2.5" stroke-dasharray="6 3" points="52,175 61.3,130.9 70.7,106.8 89.3,81.3 108,67.9 164,50.0 220,42.6 276,38.6 332,36.1"/>' +
    '<polyline fill="none" stroke="var(--bad,#B93227)" stroke-width="2.5" stroke-dasharray="2 3" points="52,175 61.3,128.1 70.7,117.3 89.3,109.8 108,106.8 164,103.6 220,102.4 276,101.8 332,101.5"/>' +
    '<g font-size="11" font-weight="bold">' +
    '<text x="338" y="28" fill="var(--accent-ink,#075363)">X</text>' +
    '<text x="338" y="42" fill="var(--warn,#8A5200)">Y</text>' +
    '<text x="338" y="105" fill="var(--bad,#B93227)">Z</text>' +
    '</g></svg>' +
    '<figcaption>Initial rate vs [S]: Curve X (solid, no inhibitor) plateaus near 98 μmol min<sup>−1</sup>; Curve Y (dashed, inhibitor 1) reaches 93 μmol min<sup>−1</sup> at 150 mmol dm<sup>−3</sup>; Curve Z (dotted, inhibitor 2) plateaus at 49 μmol min<sup>−1</sup>.</figcaption></figure>';

  var INHIB_GRAPH_JA =
    '<p>グラフは、阻害剤なし (曲線 X)、阻害剤 1 添加 (曲線 Y)、阻害剤 2 添加 (曲線 Z) の条件における、基質濃度と酵素反応の初速度の関係を示している。酵素濃度・温度・pH は一定に保った (説明用のデータ)。</p>' +
    '<figure><svg viewBox="0 0 380 220" width="100%" role="img" aria-label="阻害剤存在下での基質濃度と初速度のグラフ" style="max-width:500px">' +
    '<g stroke="var(--line,#D3DAE5)" stroke-width="1">' +
    '<line x1="52" y1="145" x2="335" y2="145"/><line x1="52" y1="115" x2="335" y2="115"/>' +
    '<line x1="52" y1="85" x2="335" y2="85"/><line x1="52" y1="55" x2="335" y2="55"/>' +
    '<line x1="52" y1="25" x2="335" y2="25"/>' +
    '</g>' +
    '<line x1="52" y1="175" x2="338" y2="175" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
    '<line x1="52" y1="175" x2="52" y2="20" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
    '<g stroke="var(--line-strong,#9FACBD)" stroke-width="1">' +
    '<line x1="108" y1="175" x2="108" y2="180"/><line x1="164" y1="175" x2="164" y2="180"/>' +
    '<line x1="220" y1="175" x2="220" y2="180"/><line x1="276" y1="175" x2="276" y2="180"/>' +
    '<line x1="332" y1="175" x2="332" y2="180"/>' +
    '</g>' +
    '<g fill="var(--ink,#101826)" font-size="10" text-anchor="middle">' +
    '<text x="52" y="191">0</text><text x="108" y="191">30</text><text x="164" y="191">60</text>' +
    '<text x="220" y="191">90</text><text x="276" y="191">120</text><text x="332" y="191">150</text>' +
    '<text x="195" y="210" font-size="11">基質濃度 [S] (mmol dm⁻³)</text>' +
    '</g>' +
    '<g fill="var(--ink,#101826)" font-size="10" text-anchor="end">' +
    '<text x="45" y="179">0</text><text x="45" y="149">20</text><text x="45" y="119">40</text>' +
    '<text x="45" y="89">60</text><text x="45" y="59">80</text><text x="45" y="29">100</text>' +
    '</g>' +
    '<text x="14" y="98" fill="var(--ink,#101826)" font-size="10" text-anchor="middle" transform="rotate(-90 14 98)">初速度 (μmol min⁻¹)</text>' +
    '<polyline fill="none" stroke="var(--accent,#0A6C7D)" stroke-width="2.5" points="52,175 61.3,81.3 70.7,59.6 89.3,44.6 108,38.6 164,32.1 220,29.8 276,28.7 332,27.9"/>' +
    '<polyline fill="none" stroke="var(--warn,#8A5200)" stroke-width="2.5" stroke-dasharray="6 3" points="52,175 61.3,130.9 70.7,106.8 89.3,81.3 108,67.9 164,50.0 220,42.6 276,38.6 332,36.1"/>' +
    '<polyline fill="none" stroke="var(--bad,#B93227)" stroke-width="2.5" stroke-dasharray="2 3" points="52,175 61.3,128.1 70.7,117.3 89.3,109.8 108,106.8 164,103.6 220,102.4 276,101.8 332,101.5"/>' +
    '<g font-size="11" font-weight="bold">' +
    '<text x="338" y="28" fill="var(--accent-ink,#075363)">X</text>' +
    '<text x="338" y="42" fill="var(--warn,#8A5200)">Y</text>' +
    '<text x="338" y="105" fill="var(--bad,#B93227)">Z</text>' +
    '</g></svg>' +
    '<figcaption>初速度と [S]：曲線 X (実線・阻害剤なし) は 98 μmol min<sup>−1</sup> 付近で一定に達し、曲線 Y (破線・阻害剤 1) は 150 mmol dm<sup>−3</sup> で 93 μmol min<sup>−1</sup> に達し、曲線 Z (点線・阻害剤 2) は 49 μmol min<sup>−1</sup> で頭打ちになる。</figcaption></figure>';

  var INHIB_GRAPH_ZH =
    '<p>圖表顯示在無抑制劑 (曲線 X)、加入抑制劑 1 (曲線 Y) 及加入抑制劑 2 (曲線 Z) 下，酶催化反應的初始速率隨底物濃度的變化。實驗期間酶濃度、溫度和 pH 均保持不變 (示意數據)。</p>' +
    '<figure><svg viewBox="0 0 380 220" width="100%" role="img" aria-label="抑制劑存在下初始反應速率與底物濃度的關係圖" style="max-width:500px">' +
    '<g stroke="var(--line,#D3DAE5)" stroke-width="1">' +
    '<line x1="52" y1="145" x2="335" y2="145"/><line x1="52" y1="115" x2="335" y2="115"/>' +
    '<line x1="52" y1="85" x2="335" y2="85"/><line x1="52" y1="55" x2="335" y2="55"/>' +
    '<line x1="52" y1="25" x2="335" y2="25"/>' +
    '</g>' +
    '<line x1="52" y1="175" x2="338" y2="175" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
    '<line x1="52" y1="175" x2="52" y2="20" stroke="var(--ink,#101826)" stroke-width="1.5"/>' +
    '<g stroke="var(--line-strong,#9FACBD)" stroke-width="1">' +
    '<line x1="108" y1="175" x2="108" y2="180"/><line x1="164" y1="175" x2="164" y2="180"/>' +
    '<line x1="220" y1="175" x2="220" y2="180"/><line x1="276" y1="175" x2="276" y2="180"/>' +
    '<line x1="332" y1="175" x2="332" y2="180"/>' +
    '</g>' +
    '<g fill="var(--ink,#101826)" font-size="10" text-anchor="middle">' +
    '<text x="52" y="191">0</text><text x="108" y="191">30</text><text x="164" y="191">60</text>' +
    '<text x="220" y="191">90</text><text x="276" y="191">120</text><text x="332" y="191">150</text>' +
    '<text x="195" y="210" font-size="11">底物濃度 [S] (mmol dm⁻³)</text>' +
    '</g>' +
    '<g fill="var(--ink,#101826)" font-size="10" text-anchor="end">' +
    '<text x="45" y="179">0</text><text x="45" y="149">20</text><text x="45" y="119">40</text>' +
    '<text x="45" y="89">60</text><text x="45" y="59">80</text><text x="45" y="29">100</text>' +
    '</g>' +
    '<text x="14" y="98" fill="var(--ink,#101826)" font-size="10" text-anchor="middle" transform="rotate(-90 14 98)">初始速率 (μmol min⁻¹)</text>' +
    '<polyline fill="none" stroke="var(--accent,#0A6C7D)" stroke-width="2.5" points="52,175 61.3,81.3 70.7,59.6 89.3,44.6 108,38.6 164,32.1 220,29.8 276,28.7 332,27.9"/>' +
    '<polyline fill="none" stroke="var(--warn,#8A5200)" stroke-width="2.5" stroke-dasharray="6 3" points="52,175 61.3,130.9 70.7,106.8 89.3,81.3 108,67.9 164,50.0 220,42.6 276,38.6 332,36.1"/>' +
    '<polyline fill="none" stroke="var(--bad,#B93227)" stroke-width="2.5" stroke-dasharray="2 3" points="52,175 61.3,128.1 70.7,117.3 89.3,109.8 108,106.8 164,103.6 220,102.4 276,101.8 332,101.5"/>' +
    '<g font-size="11" font-weight="bold">' +
    '<text x="338" y="28" fill="var(--accent-ink,#075363)">X</text>' +
    '<text x="338" y="42" fill="var(--warn,#8A5200)">Y</text>' +
    '<text x="338" y="105" fill="var(--bad,#B93227)">Z</text>' +
    '</g></svg>' +
    '<figcaption>初始速率與 [S]：曲線 X (實線，無抑制劑) 在約 98 μmol min<sup>−1</sup> 處達至平台；曲線 Y (虛線，抑制劑 1) 在 150 mmol dm<sup>−3</sup> 升至 93 μmol min<sup>−1</sup>；曲線 Z (點線，抑制劑 2) 在 49 μmol min<sup>−1</sup> 處達至平台。</figcaption></figure>';

  IB.registerTopic({
    id: "C1.1",
    slug: "c1-1",
    theme: "C",
    level: 1,
    ahlOnly: false,
    title: L("Enzymes and metabolism", "酵素と代謝", "酶與代謝"),
    guidingQuestions: [
      L("In what ways do enzymes interact with other molecules?",
        "酵素は他の分子とどのような形で相互作用するか。",
        "酶以甚麼方式與其他分子相互作用？"),
      L("What are the interdependent components of metabolism?",
        "代謝における相互依存的な構成要素とは何か。",
        "代謝中相互依存的組成部分是甚麼？")
    ],
    summary: L(
      "Metabolism is the web of all enzyme-catalysed chemical reactions in a living cell. Enzymes are globular proteins whose flexible active sites bind specific substrates by induced fit, straining bonds to lower activation energy without altering the overall energy change. At HL, you examine intracellular and extracellular pathways, metabolic heat in thermoregulation, linear versus cyclical pathways, and reversible, feedback and irreversible enzyme inhibition.",
      "代謝 (metabolism) とは、生きた細胞内で起こるすべての酵素触媒反応の網の目です。酵素は球状タンパク質で、柔軟な活性部位 (active site) が誘導適合 (induced fit) によって特定の基質と結合し、全体のエネルギー変化を変えずに結合を弱めて活性化エネルギー (activation energy) を下げます。HLではさらに、細胞内外の反応経路、体温調節における代謝熱、直線状・循環状の経路、そして可逆的・フィードバック・不可逆的な酵素阻害を学びます。",
      "代謝 (metabolism) 是活細胞內所有由酶催化的化學反應網絡。酶是球狀蛋白質，具有靈活的活性部位 (active site)，可透過誘導契合 (induced fit) 與特定底物結合，拉緊底物鍵以降低活化能 (activation energy)，同時不改變反應的整體能量變化。在 HL 中，你還會學習細胞內與細胞外途徑、代謝產熱在體溫調節中的作用、線性與循環途徑，以及可逆、反饋與不可逆的酶抑制作用。"
    ),

    sections: [
      /* ---------------------------------------------------------------- C1.1.1 */
      {
        ref: "C1.1.1",
        ahl: false,
        heading: L("Enzymes as biological catalysts", "生体触媒としての酵素", "酶作為生物催化劑"),
        body: L(
          "<p>A <strong>catalyst</strong> is a substance that speeds up the rate of a chemical reaction without being consumed or permanently changed by it. In living organisms, almost all biological catalysts are <span class=\"term\">enzymes</span> — globular proteins folded into precise three-dimensional shapes.</p>" +
          "<ul>" +
          "<li>Without enzymes, most biochemical reactions inside cells would occur far too slowly at body temperature to sustain life.</li>" +
          "<li>Because an enzyme emerges unchanged at the end of each catalytic cycle, a single enzyme molecule can process thousands of reactant molecules every second.</li>" +
          "<li>Cells therefore only need small quantities of each enzyme, and enzymes can be reused repeatedly.</li>" +
          "</ul>",
          "<p><strong>触媒 (catalyst)</strong> とは、自身は消費されたり永久に変化したりすることなく、化学反応の速度を速める物質です。生物の体内では、ほとんどすべての生体触媒が<span class=\"term\">酵素 (enzyme)</span>、すなわち正確な立体構造に折りたたまれた球状タンパク質です。</p>" +
          "<ul>" +
          "<li>酵素がなければ、体温ほどの温度では細胞内の生化学反応の大部分は遅すぎて生命を維持できません。</li>" +
          "<li>酵素は1回の反応サイクルが終わると元の状態で戻るため、1分子の酵素が1秒間に何千個もの反応物分子を処理できます。</li>" +
          "<li>したがって細胞は各酵素を少量しか必要とせず、酵素は繰り返し再利用されます。</li>" +
          "</ul>",
          "<p><strong>催化劑 (catalyst)</strong> 是指能加快化學反應速率，而自身不會被消耗或永久改變的物質。在生物體內，幾乎所有生物催化劑都是<span class=\"term\">酶 (enzyme)</span>——即摺疊成精確三維形狀的球狀蛋白質。</p>" +
          "<ul>" +
          "<li>如果沒有酶，在體溫條件下細胞內大部分生化反應都會進行得太慢，無法維持生命。</li>" +
          "<li>由於酶在每次催化循環結束後都保持不變，單一個酶分子每秒可催化數千個反應物分子。</li>" +
          "<li>因此細胞只需少量每種酶，且酶可重複使用。</li>" +
          "</ul>"
        )
      },

      /* ---------------------------------------------------------------- C1.1.2 */
      {
        ref: "C1.1.2",
        ahl: false,
        heading: L("The role of enzymes in metabolism", "代謝における酵素の役割", "酶在代謝中的角色"),
        body: L(
          "<p><span class=\"term\">Metabolism</span> is the sum of all chemical reactions taking place inside a cell or whole organism. Rather than happening as isolated steps, metabolic reactions form a complex, interconnected <strong>web of pathways</strong>.</p>" +
          "<ul>" +
          "<li>The product of one enzyme-catalysed reaction frequently becomes the reactant (substrate) for the next enzyme in a pathway, or branches into another pathway.</li>" +
          "<li>Because each step requires its own specific enzyme, cells regulate their metabolism by switching genes on or off to control which enzymes are synthesised, and by activating or inhibiting existing enzymes.</li>" +
          "</ul>",
          "<p><span class=\"term\">代謝 (metabolism)</span> とは、1つの細胞または生物全体の中で起こるすべての化学反応の総体です。代謝反応は単独で起こるのではなく、互いにつながり合った複雑な<strong>反応の網の目 (web of pathways)</strong> を形づくっています。</p>" +
          "<ul>" +
          "<li>ある酵素反応の生成物は、多くの場合、次の酵素の反応物 (基質) になるか、別の経路へ枝分かれします。</li>" +
          "<li>各段階には固有の酵素が必要なため、細胞は遺伝子のオン・オフを切り替えてどの酵素を合成するかを調節したり、既存の酵素を活性化・阻害したりして代謝を制御しています。</li>" +
          "</ul>",
          "<p><span class=\"term\">代謝 (metabolism)</span> 是指在細胞或整個生物體內發生的所有化學反應的總和。代謝反應並非孤立進行，而是構成一個複雜且互相連結的<strong>反應網絡 (web of pathways)</strong>。</p>" +
          "<ul>" +
          "<li>一個酶催化反應的生成物，往往成為下一個酶的反應物 (底物)，或分流至另一條代謝途徑。</li>" +
          "<li>由於每一步都需要專屬的酶，細胞可透過開啟或關閉基因來控制合成哪些酶，並藉激活或抑制現有的酶來調控代謝。</li>" +
          "</ul>"
        )
      },

      /* ---------------------------------------------------------------- C1.1.3 */
      {
        ref: "C1.1.3",
        ahl: false,
        heading: L("Anabolic and catabolic reactions", "同化反応と異化反応", "合成代謝與分解代謝反應"),
        body: L(
          "<p>Metabolism has two complementary halves: building complex molecules up (<span class=\"term\">anabolism</span>) and breaking them down (<span class=\"term\">catabolism</span>).</p>" +
          "<table>" +
          "<tr><th>Feature</th><th>Anabolic reactions (Anabolism)</th><th>Catabolic reactions (Catabolism)</th></tr>" +
          "<tr><td><strong>Overall change</strong></td><td>Smaller monomers are built into larger, complex macromolecules.</td><td>Larger macromolecules are broken down into smaller monomers or simple molecules.</td></tr>" +
          "<tr><td><strong>Typical mechanism</strong></td><td><strong>Condensation</strong> reactions (covalent bond formed, water molecule released).</td><td><strong>Hydrolysis</strong> reactions (water added to break covalent bonds) and oxidative breakdown.</td></tr>" +
          "<tr><td><strong>Energy transfer</strong></td><td><strong>Requires energy input</strong> (endothermic), normally supplied by hydrolysis of ATP.</td><td><strong>Releases energy</strong> (exothermic); part is captured to synthesise ATP and part is released as heat.</td></tr>" +
          "<tr><td><strong>Examples</strong></td><td>Protein synthesis from amino acids; glycogen or starch synthesis from glucose; DNA synthesis.</td><td>Digestion of starch to glucose; digestion of proteins to amino acids; oxidation of glucose in cell respiration.</td></tr>" +
          "</table>",
          "<p>代謝には、複雑な分子を組み立てる (<span class=\"term\">同化 (anabolism)</span>) 過程と、分解する (<span class=\"term\">異化 (catabolism)</span>) 過程という、互いに補い合う2つの側面があります。</p>" +
          "<table>" +
          "<tr><th>特徴</th><th>同化反応 (Anabolism)</th><th>異化反応 (Catabolism)</th></tr>" +
          "<tr><td><strong>全体としての変化</strong></td><td>小さな単量体から大きく複雑な高分子を組み立てる。</td><td>大きな高分子を小さな単量体や単純な分子へ分解する。</td></tr>" +
          "<tr><td><strong>主な反応機構</strong></td><td><strong>縮合反応 (condensation)</strong> (共有結合ができ、水分子が1つ放出される)。</td><td><strong>加水分解 (hydrolysis)</strong> (水を加えて共有結合を切る) および酸化による分解。</td></tr>" +
          "<tr><td><strong>エネルギーの出入り</strong></td><td><strong>エネルギーの投入が必要</strong> (吸熱反応)。通常は ATP の加水分解で供給される。</td><td><strong>エネルギーを放出する</strong> (発熱反応)。一部は ATP 合成に蓄えられ、一部は熱として放出される。</td></tr>" +
          "<tr><td><strong>例</strong></td><td>アミノ酸からのタンパク質合成、グルコースからのグリコーゲン・デンプン合成、DNA 合成。</td><td>デンプンからグルコースへの消化、タンパク質からアミノ酸への消化、細胞呼吸でのグルコースの酸化。</td></tr>" +
          "</table>",
          "<p>代謝包含兩個相輔相成的部分：合成複雜分子 (<span class=\"term\">合成代謝 (anabolism)</span>) 與分解大分子 (<span class=\"term\">分解代謝 (catabolism)</span>)。</p>" +
          "<table>" +
          "<tr><th>特徵</th><th>合成代謝反應 (Anabolism)</th><th>分解代謝反應 (Catabolism)</th></tr>" +
          "<tr><td><strong>整體變化</strong></td><td>由細小單體建構出較大且複雜的大分子。</td><td>把較大的大分子分解成較小的單體或簡單分子。</td></tr>" +
          "<tr><td><strong>常見機制</strong></td><td><strong>縮合反應 (condensation)</strong> (形成共價鍵，同時釋出一個水分子)。</td><td><strong>水解反應 (hydrolysis)</strong> (加入水分子以斷開共價鍵) 及氧化分解。</td></tr>" +
          "<tr><td><strong>能量轉移</strong></td><td><strong>需要輸入能量</strong> (吸熱)，通常由 ATP 水解提供。</td><td><strong>釋出能量</strong> (放熱)；部分能量用於合成 ATP，部分以熱能散失。</td></tr>" +
          "<tr><td><strong>例子</strong></td><td>由氨基酸合成蛋白質；由葡萄糖合成糖原或澱粉；DNA 合成。</td><td>把澱粉消化成葡萄糖；把蛋白質消化成氨基酸；細胞呼吸中氧化葡萄糖。</td></tr>" +
          "</table>"
        ),
        examTip: L(
          "To distinguish anabolism and catabolism cleanly, state both direction and energy: anabolism uses condensation and requires energy (ATP), whereas catabolism uses hydrolysis or oxidation and releases energy.",
          "同化と異化を明確に区別するには、方向性とエネルギーの両方を書きます。同化は縮合反応でエネルギー (ATP) を必要とし、異化は加水分解や酸化でエネルギーを放出します。",
          "區分合成代謝與分解代謝時，應同時說明方向和能量：合成代謝透過縮合反應並需要能量 (ATP)；分解代謝透過水解或氧化並釋出能量。"
        )
      },

      /* ---------------------------------------------------------------- C1.1.4 */
      {
        ref: "C1.1.4",
        ahl: false,
        heading: L("Globular proteins and the active site", "球状タンパク質と活性部位", "球狀蛋白質與活性部位"),
        body: L(
          "<p>Enzymes are <strong>globular proteins</strong>. In aqueous cell fluids, hydrophobic R-groups fold inward while hydrophilic R-groups face outward, giving the enzyme a compact, water-soluble 3-D structure.</p>" +
          "<ul>" +
          "<li>Tucked into the surface of this folded protein is a specific cleft or pocket called the <span class=\"term\">active site</span>.</li>" +
          "<li>The active site is formed by a relatively small number of amino acids brought close together by tertiary (and sometimes quaternary) folding, even though they may lie far apart along the polypeptide chain.</li>" +
          "<li>The molecule(s) that bind to the active site and undergo reaction are called the <span class=\"term\">substrate(s)</span>, temporarily forming an <strong>enzyme–substrate complex</strong>.</li>" +
          "</ul>",
          "<p>酵素は<strong>球状タンパク質 (globular protein)</strong> です。水溶性の細胞液中では、疎水性の R 基が内側へ折りたたまれ、親水性の R 基が外側に向くため、コンパクトで水に溶けやすい立体構造になります。</p>" +
          "<ul>" +
          "<li>この折りたたまれたタンパク質の表面のくぼみやポケットが<span class=\"term\">活性部位 (active site)</span> です。</li>" +
          "<li>活性部位は、ポリペプチド鎖の上では離れていても、三次構造 (あるいは四次構造) の折りたたみによって近くに集められた少数のアミノ酸からつくられます。</li>" +
          "<li>活性部位に結合して反応を受ける分子を<span class=\"term\">基質 (substrate)</span> とよび、一時的に<strong>酵素–基質複合体 (enzyme–substrate complex)</strong> を形成します。</li>" +
          "</ul>",
          "<p>酶是<strong>球狀蛋白質 (globular protein)</strong>。在細胞的水性液體中，疏水性 R 基向內摺疊，而親水性 R 基朝向外側，使酶形成緊密且可溶於水的三維結構。</p>" +
          "<ul>" +
          "<li>在這個摺疊蛋白質表面上有一個特定的凹槽或口袋，稱為<span class=\"term\">活性部位 (active site)</span>。</li>" +
          "<li>活性部位由少數特定氨基酸構成；它們在多肽鏈上可能相距甚遠，但經三級 (有時包括四級) 摺疊而彼此靠近。</li>" +
          "<li>結合到活性部位並進行反應的分子稱為<span class=\"term\">底物 (substrate)</span>，兩者會暫時形成<strong>酶–底物複合物 (enzyme–substrate complex)</strong>。</li>" +
          "</ul>"
        )
      },

      /* ---------------------------------------------------------------- C1.1.5 */
      {
        ref: "C1.1.5",
        ahl: false,
        heading: L("Induced-fit binding and bond straining", "誘導適合による結合と結合のひずみ", "誘導契合與底物鍵的張力"),
        body: L(
          "<p>Early diagrams compared an enzyme and substrate to a rigid lock and key. Modern evidence shows that neither the active site nor the substrate is completely rigid. Instead, catalysis works by <span class=\"term\">induced fit</span>.</p>" +
          "<ol>" +
          "<li><strong>Initial contact:</strong> the substrate enters the active site and forms weak non-covalent interactions (hydrogen bonds, ionic attractions, hydrophobic interactions) with R-groups lining the pocket.</li>" +
          "<li><strong>Conformational change:</strong> these interactions induce a slight change in shape in <em>both</em> the enzyme's active site and the substrate so they fit together more tightly.</li>" +
          "<li><strong>Transition-state stress:</strong> changing shape bends and <strong>strains covalent bonds</strong> in the substrate, weakening them and lowering the energy needed to reach the transition state (lowering the activation energy, E<sub>a</sub>).</li>" +
          "<li><strong>Product release:</strong> once the bonds break or rearrange into products, the products no longer match the active site closely and detach. The enzyme springs back to its original conformation.</li>" +
          "</ol>",
          "<p>初期の説明では酵素と基質を硬い鍵と鍵穴にたとえていましたが、現代の証拠は、活性部位も基質も完全には硬くないことを示しています。実際には<span class=\"term\">誘導適合 (induced fit)</span> によって触媒作用が進みます。</p>" +
          "<ol>" +
          "<li><strong>初期接触：</strong>基質が活性部位に入り、ポケットの内側の R 基と弱い非共有結合性の相互作用 (水素結合、イオン結合、疎水性相互作用) をつくります。</li>" +
          "<li><strong>立体構造の変化：</strong>この相互作用により、酵素の活性部位と基質の<em>両方</em>の形がわずかに変化し、よりぴったりと密着します。</li>" +
          "<li><strong>遷移状態のひずみ：</strong>形の変化によって基質内の<strong>共有結合にひずみ (strain)</strong> が生じて弱まり、遷移状態に達するのに必要なエネルギー (活性化エネルギー E<sub>a</sub>) が下がります。</li>" +
          "<li><strong>生成物の放出：</strong>結合が切れたり組み替えられたりして生成物になると、生成物は活性部位に合わなくなって離れ、酵素は元の立体構造に戻ります。</li>" +
          "</ol>",
          "<p>早期的模型曾把酶和底物比作剛性的鎖與鑰匙，但現代證據顯示活性部位和底物都不是完全剛性的。實際上，催化作用是透過<span class=\"term\">誘導契合 (induced fit)</span> 進行的。</p>" +
          "<ol>" +
          "<li><strong>初步接觸：</strong>底物進入活性部位，與袋內的 R 基形成微弱的非共價相互作用 (氫鍵、離子吸引、疏水相互作用)。</li>" +
          "<li><strong>構象改變：</strong>這些相互作用會誘導酶的活性部位和底物<em>兩者</em>的形狀同時發生輕微改變，使兩者更緊密地配合。</li>" +
          "<li><strong>過渡態張力：</strong>形狀改變會扭曲並<strong>拉緊底物內的共價鍵</strong>，使之變弱，從而降低達到過渡態所需的能量 (降低活化能 E<sub>a</sub>)。</li>" +
          "<li><strong>釋出生成物：</strong>當化學鍵斷裂或重排形成生成物後，生成物不再與活性部位緊密吻合而脫離，酶則恢復原來的構象。</li>" +
          "</ol>"
        ),
        examTip: L(
          "Never describe the active site as a rigid lock. State that BOTH the active site and substrate change conformation (induced fit), straining bonds in the substrate to lower activation energy.",
          "活性部位を硬い鍵穴と書いてはいけません。活性部位と基質の両方が形を変え (誘導適合)、基質の結合にひずみを生じさせて活性化エネルギーを下げると説明しましょう。",
          "切勿把活性部位描述成剛性的鎖。要說明活性部位和底物兩者都會改變構象 (誘導契合)，拉緊底物的鍵從而降低活化能。"
        )
      },

      /* ---------------------------------------------------------------- C1.1.6 */
      {
        ref: "C1.1.6",
        ahl: false,
        heading: L("Molecular motion, collisions and immobilised enzymes", "分子運動・衝突と固定化酵素", "分子運動、碰撞與固定化酶"),
        body: L(
          "<p>Enzymes do not pull substrates toward themselves from a distance. In aqueous solution, catalysis relies on random thermal motion and collisions.</p>" +
          "<ul>" +
          "<li><strong>Solution collisions:</strong> dissolved enzyme and substrate molecules possess kinetic energy and move continuously in random directions. A reaction happens only when a substrate collides with the active site in the correct orientation and with enough energy to overcome E<sub>a</sub>.</li>" +
          "<li><strong>Large or immobile substrates:</strong> substrates such as cellulose fibres, starch granules, or membrane-bound lipids are too large or insoluble to diffuse quickly. Instead, smaller, soluble enzyme molecules diffuse rapidly through water to collide with the stationary substrate.</li>" +
          "<li><strong><span class=\"term\">Immobilised enzymes</span> in industry:</strong> in biotechnology (for example, using lactase trapped in alginate beads or bound to membranes to make lactose-free milk), the <em>enzyme</em> is held stationary while the liquid substrate flows past it. Immobilisation prevents enzyme loss, keeps products enzyme-free without costly purification, allows continuous reuse, and often stabilises the enzyme against heat or pH shifts.</li>" +
          "</ul>",
          "<p>酵素が離れた場所から基質を引き寄せることはありません。水溶液中での触媒作用は、ランダムな熱運動と衝突によって起こります。</p>" +
          "<ul>" +
          "<li><strong>溶液中の衝突：</strong>溶けている酵素と基質の分子は運動エネルギーをもち、あらゆる方向に絶えず不規則に動いています。基質が正しい向きで、かつ E<sub>a</sub> を超えるエネルギーをもって活性部位に衝突したときにだけ反応が起こります。</li>" +
          "<li><strong>大型または動かない基質：</strong>セルロース繊維、デンプン粒、膜に埋め込まれた脂質などの基質は大きすぎるか不溶性で、速く拡散できません。その代わり、より小さく水溶性の酵素分子が水中を速く拡散して、静止している基質に衝突します。</li>" +
          "<li><strong>産業における<span class=\"term\">固定化酵素 (immobilised enzyme)</span>：</strong>バイオテクノロジー (例：アルギン酸ビーズに閉じ込めたり膜に結合させたりしたラクターゼで乳糖不耐症向けの無乳糖牛乳をつくる) では、<em>酵素</em>のほうを固定し、基質溶液を流して接触させます。固定化により酵素の流出を防ぎ、精製なしで生成物に酵素が混ざらず、繰り返し再利用でき、熱や pH 変化に対する安定性も高まります。</li>" +
          "</ul>",
          "<p>酶不會從遠處把底物吸過來。在水溶液中，催化作用依賴隨機的熱運動和碰撞。</p>" +
          "<ul>" +
          "<li><strong>溶液中的碰撞：</strong>溶解的酶和底物分子具有動能，會不斷向隨機方向移動。只有當底物以正確的方向碰撞活性部位，且具有足夠超越 E<sub>a</sub> 的能量時，反應才會發生。</li>" +
          "<li><strong>大型或不動的底物：</strong>纖維素纖維、澱粉顆粒或膜上的脂質等底物太大或不溶於水，難以快速擴散。此時，較細小且可溶的酶分子會快速在水中擴散，去碰撞靜止的底物。</li>" +
          "<li><strong>工業上的<span class=\"term\">固定化酶 (immobilised enzyme)</span>：</strong>在生物科技中 (例如把乳糖酶固定在海藻酸鈉珠粒內或膜上以生產無乳糖牛奶)，反而是把<em>酶</em>固定不動，讓底物溶液流過它。固定化可防止酶流失、使產物不含酶而無需昂貴純化、容許重複使用，並常能提高酶對溫度和 pH 變化的穩定性。</li>" +
          "</ul>"
        )
      },

      /* ---------------------------------------------------------------- C1.1.7 */
      {
        ref: "C1.1.7",
        ahl: false,
        heading: L("Active site specificity and denaturation", "活性部位の特異性と変性", "活性部位的專一性與變性"),
        body: L(
          "<p>Because each enzyme's active site has a distinct 3-D geometry and chemical pattern of charged and polar R-groups, enzymes show high <strong>substrate specificity</strong> — typically catalysing only one reaction or acting on one specific substrate.</p>" +
          "<p><span class=\"term\">Denaturation</span> is a structural change that alters an enzyme's 3-D conformation so its active site no longer fits its substrate, causing loss of catalytic activity.</p>" +
          "<ul>" +
          "<li><strong>High temperature:</strong> increased thermal kinetic energy makes atoms vibrate more vigorously, breaking weak <strong>hydrogen bonds</strong>, <strong>ionic bonds</strong>, and <strong>hydrophobic interactions</strong> that hold the tertiary conformation.</li>" +
          "<li><strong>Extreme pH:</strong> excess H<sup>+</sup> (acidic) or OH<sup>−</sup> (alkaline) alters the ionisation state (charges) of acidic and basic R-groups, breaking <strong>ionic bonds</strong> and disrupting hydrogen bonds in the active site.</li>" +
          "<li><strong>Peptide bonds survive:</strong> denaturation unfolds or distorts the 3-D structure without breaking strong covalent peptide bonds, so the amino acid sequence (primary structure) stays intact. Denaturation by strong heating or extreme pH is usually permanent.</li>" +
          "</ul>",
          "<p>それぞれの酵素の活性部位は固有の立体配置と電荷・極性 R 基の配置をもつため、酵素は高い<strong>基質特異性 (substrate specificity)</strong> を示し、通常は1つの反応または特定の基質だけに作用します。</p>" +
          "<p><span class=\"term\">変性 (denaturation)</span> とは、酵素の立体構造が変化して活性部位の形が基質に合わなくなり、触媒活性が失われる現象です。</p>" +
          "<ul>" +
          "<li><strong>高温：</strong>熱運動エネルギーの増加によって原子が激しく振動し、三次構造を保つ弱い<strong>水素結合</strong>、<strong>イオン結合</strong>、<strong>疎水性相互作用</strong>が切れます。</li>" +
          "<li><strong>極端な pH：</strong>過剰な H<sup>+</sup> (酸性) や OH<sup>−</sup> (塩基性) が酸性・塩基性 R 基の電離状態 (電荷) を変え、活性部位の<strong>イオン結合</strong>を切り、水素結合を乱します。</li>" +
          "<li><strong>ペプチド結合は切れない：</strong>変性は強い共有結合であるペプチド結合を切らずに立体構造をほどくため、アミノ酸配列 (一次構造) はそのまま残ります。強い加熱や極端な pH による変性は通常不可逆です。</li>" +
          "</ul>",
          "<p>由於每種酶的活性部位都具有獨特的三維形狀以及帶電和極性 R 基的分布，酶表現出高度的<strong>底物專一性 (substrate specificity)</strong>——通常只催化一種反應或作用於一種特定底物。</p>" +
          "<p><span class=\"term\">變性 (denaturation)</span> 是指結構改變令酶的三維構象變形，使活性部位不再配合底物，從而喪失催化活性。</p>" +
          "<ul>" +
          "<li><strong>高溫：</strong>熱動能增加使原子更劇烈地振動，破壞維持三級構象的弱<strong>氫鍵</strong>、<strong>離子鍵</strong>和<strong>疏水相互作用</strong>。</li>" +
          "<li><strong>極端 pH 值：</strong>過多 H<sup>+</sup> (酸性) 或 OH<sup>−</sup> (鹼性) 會改變酸性和鹼性 R 基的電離狀態 (電荷)，破壞活性部位中的<strong>離子鍵</strong>並干擾氫鍵。</li>" +
          "<li><strong>肽鍵保持完整：</strong>變性會改變或展開三維結構，但不會破壞強共價的肽鍵，所以氨基酸序列 (一級結構) 維持不變。強烈加熱或極端 pH 引起的變性通常是永久性的。</li>" +
          "</ul>"
        ),
        examTip: L(
          "Never write that an enzyme 'dies' or that 'peptide bonds break' during denaturation. State that weak hydrogen and ionic bonds break, altering the 3-D shape of the active site.",
          "変性で「酵素が死ぬ」や「ペプチド結合が切れる」と書いてはいけません。「弱い水素結合やイオン結合が切れて活性部位の立体構造が変わる」と答えましょう。",
          "切勿寫「酶死了」或「變性破壞了肽鍵」。要說明弱氫鍵和離子鍵斷裂，改變了活性部位的三維形狀。"
        )
      },

      /* ---------------------------------------------------------------- C1.1.8 */
      {
        ref: "C1.1.8",
        ahl: false,
        heading: L("Effects of temperature, pH and substrate concentration", "温度・pH・基質濃度が酵素反応速度に与える影響", "溫度、pH 和底物濃度對酶活性的影響"),
        widget: "enzyme-kinetics",
        widgetOptions: { tab: 0 },
        body: L(
          "<p>Three key environmental and concentration variables control the rate of an enzyme-catalysed reaction:</p>" +
          "<ul>" +
          "<li><strong>Temperature:</strong> below the optimum temperature, warming increases molecular kinetic energy, causing more frequent collisions and more collisions with at least the activation energy, so rate rises steadily (cooling slows rate reversibly without denaturation). Above the optimum temperature, denaturation rapidly distorts active sites and rate drops sharply to zero.</li>" +
          "<li><strong>pH:</strong> each enzyme has an <strong>optimum pH</strong> (for example, ~pH 2 for stomach pepsin, ~pH 7 for salivary amylase, ~pH 8 for pancreatic trypsin). Moving either above or below the optimum alters R-group charges, disrupting ionic bonds and active-site shape so rate falls symmetrically into a bell-shaped curve.</li>" +
          "<li><strong>Substrate concentration ([S]):</strong> at low [S], active sites are mostly empty, so raising [S] increases substrate–active site collision frequency and rate rises steeply. At high [S], all active sites are continuously occupied (<strong>active-site saturation</strong>); the curve reaches a <strong>plateau</strong> because enzyme concentration is now the limiting factor.</li>" +
          "</ul>" +
          "<p>Use the interactive simulator below to vary temperature, pH and substrate concentration and observe how collisions and active-site shape produce each curve.</p>",
          "<p>酵素触媒反応の速度を左右する主な要因は次の3つです。</p>" +
          "<ul>" +
          "<li><strong>温度：</strong>最適温度より低い範囲では、温度が上がると分子の運動エネルギーが増え、衝突回数と活性化エネルギーを超える衝突の割合が増えるため反応速度は上昇します (低温では変性せず可逆的に遅くなるだけです)。最適温度を超えると変性が急速に進んで活性部位がゆがみ、速度は急落してゼロになります。</li>" +
          "<li><strong>pH：</strong>酵素ごとに<strong>最適 pH (optimum pH)</strong> があります (例：胃のペプシンは約 pH 2、唾液アミラーゼは約 pH 7、膵液のトリプシンは約 pH 8)。最適 pH からずれると R 基の電荷が変化してイオン結合と活性部位の形が乱れ、速度は鐘形の曲線を描いて低下します。</li>" +
          "<li><strong>基質濃度 ([S])：</strong>[S] が低いときは活性部位の多くが空いているため、[S] を増やすと基質と活性部位の衝突頻度が増え、速度が急上昇します。[S] が高いときはすべての活性部位が常に基質で占められる (<strong>活性部位の飽和 (saturation)</strong>) ため、酵素濃度が制限要因となり、曲線は<strong>プラトー (頭打ち)</strong> に達します。</li>" +
          "</ul>" +
          "<p>下のインタラクティブシミュレーターで温度・pH・基質濃度を動かし、衝突と活性部位の形が各曲線をどのように生み出すか確認しましょう。</p>",
          "<p>以下三個環境和濃度變量控制酶催化反應的速率：</p>" +
          "<ul>" +
          "<li><strong>溫度：</strong>在最適溫度以下，升溫增加分子的動能，令碰撞更頻密且具足夠活化能的碰撞增加，所以速率穩步上升 (降溫只會可逆地減慢速率而不會變性)。超過最適溫度後，變性迅速使活性部位變形，速率急劇跌至零。</li>" +
          "<li><strong>pH：</strong>每種酶都有其<strong>最適 pH (optimum pH)</strong> (例如胃蛋白酶約 pH 2、唾液澱粉酶約 pH 7、胰蛋白酶約 pH 8)。偏離最適 pH 會改變 R 基的電荷，破壞離子鍵並改變活性部位形狀，使速率呈鐘形曲線下降。</li>" +
          "<li><strong>底物濃度 ([S])：</strong>在低 [S] 時，大部分活性部位空置，提高 [S] 會增加底物與活性部位的碰撞頻率，速率急升。在高 [S] 時，所有活性部位持續被佔滿 (<strong>活性部位飽和 (saturation)</strong>)；由於酶濃度成為限制因素，曲線達至<strong>平台期 (plateau)</strong>。</li>" +
          "</ul>" +
          "<p>使用下方的互動模擬器調節溫度、pH 和底物濃度，觀察碰撞頻率和活性部位形狀如何塑造每條曲線。</p>"
        )
      },

      /* ---------------------------------------------------------------- C1.1.9 */
      {
        ref: "C1.1.9",
        ahl: false,
        heading: L("Measuring enzyme reaction rates", "酵素反応速度の測定と実験設計", "量度酶催化反應速率與實驗設計"),
        body: L(
          "<p>The rate of an enzyme-catalysed reaction is defined as the <strong>amount of product formed per unit time</strong> or the <strong>amount of substrate consumed per unit time</strong> (e.g. cm<sup>3</sup> O<sub>2</sub> min<sup>−1</sup> or change in absorbance s<sup>−1</sup>).</p>" +
          "<ul>" +
          "<li><strong>Independent variable (IV):</strong> the single factor deliberately varied (such as temperature, buffer pH, or substrate concentration).</li>" +
          "<li><strong>Dependent variable (DV):</strong> the measurable output tracked over time. Common techniques include measuring oxygen gas volume from catalase + H<sub>2</sub>O<sub>2</sub> with a gas syringe or mass loss on a balance, timing starch disappearance with iodine solution, or recording colour change continuously with a <strong>colorimeter</strong> or spectrophotometer.</li>" +
          "<li><strong>Control variables (CV):</strong> every other factor that affects enzyme activity must be held constant — e.g. pH maintained with a <strong>buffer solution</strong>, temperature maintained with a thermostatically controlled <strong>water bath</strong>, plus fixed enzyme and substrate volumes and concentrations.</li>" +
          "<li><strong>Initial rate:</strong> enzyme rates are normally measured right at the start of the reaction (the steepest gradient at <em>t</em> = 0), before substrate depletion, product build-up, or prolonged heat exposure slows the reaction down.</li>" +
          "</ul>",
          "<p>酵素触媒反応の速度は、<strong>単位時間あたりに生成された生成物の量</strong>、または<strong>単位時間あたりに消費された基質の量</strong>として表します (例：cm<sup>3</sup> O<sub>2</sub> min<sup>−1</sup> や 吸光度変化 s<sup>−1</sup>)。</p>" +
          "<ul>" +
          "<li><strong>独立変数 (IV)：</strong>意図的に変化させる1つの要因 (温度、緩衝液の pH、基質濃度など)。</li>" +
          "<li><strong>従属変数 (DV)：</strong>時間経過とともに測定する結果。代表的な測定法には、カタラーゼと H<sub>2</sub>O<sub>2</sub> の反応で発生する酸素量をガスシリンジや電子天秤の質量減少で測る方法、ヨウ素液でデンプンが消失する時間を測る方法、<strong>比色計 (colorimeter)</strong> や分光光度計で色の変化を連続記録する方法があります。</li>" +
          "<li><strong>対照変数 (CV)：</strong>酵素活性に影響する他のすべての要因を一定に保ちます。たとえば、<strong>緩衝液 (buffer solution)</strong> で pH を一定にし、恒温<strong>ウォーターバス (water bath)</strong> で温度を一定に保ち、酵素や基質の体積と濃度も揃えます。</li>" +
          "<li><strong>初速度 (initial rate)：</strong>基質の減少、生成物の蓄積、または長時間の加熱による失活が影響する前に、反応開始直後 (<em>t</em> = 0 の最も急な傾き) で測定します。</li>" +
          "</ul>",
          "<p>酶催化反應的速率定義為<strong>每單位時間生成的產物量</strong>或<strong>每單位時間消耗的底物量</strong> (例如 cm<sup>3</sup> O<sub>2</sub> min<sup>−1</sup> 或吸光度變化 s<sup>−1</sup>)。</p>" +
          "<ul>" +
          "<li><strong>自變量 (IV)：</strong>人為改變的單一因素 (例如溫度、緩衝液 pH 或底物濃度)。</li>" +
          "<li><strong>因變量 (DV)：</strong>隨時間量度的可測結果。常用方法包括：用氣體針筒或電子天平量度過氧化氫酶分解 H<sub>2</sub>O<sub>2</sub> 釋出的氧氣量、用碘液計時澱粉完全消失的時間，或用<strong>比色計 (colorimeter)</strong>／分光光度計連續記錄吸光度變化。</li>" +
          "<li><strong>控制變量 (CV)：</strong>其餘所有會影響酶活性的因素必須保持恆定——例如以<strong>緩衝溶液 (buffer solution)</strong> 維持 pH 恆定、以恆溫<strong>水浴 (water bath)</strong> 控制溫度，以及固定酶和底物的體積與濃度。</li>" +
          "<li><strong>初始速率 (initial rate)：</strong>通常在反應剛開始時 (<em>t</em> = 0 處最陡峭的斜率) 量度，以免底物耗盡、產物累積或長時間受熱變性影響結果。</li>" +
          "</ul>"
        ),
        examTip: L(
          "In method and evaluation questions, state both the control variable AND how it is kept constant (e.g. 'control pH using a buffer solution; control temperature using a water bath').",
          "実験法や評価の問題では、対照変数の名前だけでなく「緩衝液で pH を一定にする」「ウォーターバスで温度を一定に保つ」のように管理方法も書きましょう。",
          "在實驗設計或評估題中，不但要寫出控制變量，還要寫明如何保持恆定 (例如「用緩衝溶液維持 pH 恆定；用水浴保持溫度恆定」)。"
        )
      },

      /* ---------------------------------------------------------------- C1.1.10 */
      {
        ref: "C1.1.10",
        ahl: false,
        heading: L("Activation energy and reaction energy profiles", "活性化エネルギーとエネルギー変化図", "活化能與反應能量曲線"),
        body: L(
          "<p>Even energy-releasing (exothermic) reactions rarely start spontaneously at room temperature because reactant molecules must first reach an unstable high-energy <strong>transition state</strong> where existing bonds begin to break. The minimum energy required to reach this transition state is the <span class=\"term\">activation energy (E<sub>a</sub>)</span>.</p>" +
          "<ul>" +
          "<li>By binding the substrate through induced fit and straining its bonds, an enzyme provides an alternative pathway with a <strong>lower transition-state energy</strong>, reducing E<sub>a</sub>.</li>" +
          "<li>Because a much larger fraction of colliding molecules now have at least E<sub>a</sub>, the reaction proceeds far faster.</li>" +
          "<li>Crucially, the enzyme does <strong>not</strong> alter the energy of the reactants, the energy of the products, or the net energy change (<strong>ΔH</strong>). Reversible reactions simply reach chemical equilibrium faster without shifting the final equilibrium yield.</li>" +
          "</ul>" + EA_PROFILE_EN,
          "<p>エネルギーを放出する反応 (発熱反応) であっても、室温で自然にすぐ始まることはほとんどありません。反応物分子はまず、既存の結合が切れ始める不安定で高エネルギーな<strong>遷移状態 (transition state)</strong> に達する必要があるためです。この遷移状態に達するために必要な最小限のエネルギーが<span class=\"term\">活性化エネルギー (activation energy, E<sub>a</sub>)</span> です。</p>" +
          "<ul>" +
          "<li>酵素は誘導適合によって基質と結合し結合にひずみを生じさせることで、<strong>遷移状態のエネルギーが低い別経路</strong>を提供し、E<sub>a</sub> を下げます。</li>" +
          "<li>その結果、E<sub>a</sub> 以上のエネルギーをもつ衝突分子の割合が大幅に増え、反応がはるかに速く進みます。</li>" +
          "<li>重要な点として、酵素は反応物のエネルギー、生成物のエネルギー、正味のエネルギー変化 (<strong>ΔH</strong>) のいずれも変えません。可逆反応では、最終的な平衡の収率を変えずに、より速く平衡に達するだけです。</li>" +
          "</ul>" + EA_PROFILE_JA,
          "<p>即使是放能 (放熱) 反應，在室溫下也很少立即自動開始，因為反應物分子必須先達到不穩定、高能量的<strong>過渡態 (transition state)</strong>，舊鍵才開始斷裂。達到這個過渡態所需的最低能量稱為<span class=\"term\">活化能 (activation energy, E<sub>a</sub>)</span>。</p>" +
          "<ul>" +
          "<li>酶透過誘導契合與底物結合並拉緊其化學鍵，提供一條<strong>過渡態能量較低</strong>的替代途徑，從而降低 E<sub>a</sub>。</li>" +
          "<li>因此擁有至少 E<sub>a</sub> 能量的碰撞分子比例大幅增加，反應速率顯著加快。</li>" +
          "<li>關鍵在於：酶並<strong>不會</strong>改變反應物的能量、生成物的能量，或反應的淨能量變化 (<strong>ΔH</strong>)。可逆反應只是更快達至化學平衡，不會改變最終平衡產量。</li>" +
          "</ul>" + EA_PROFILE_ZH
        )
      },

      /* ---------------------------------------------------------------- C1.1.11 (AHL) */
      {
        ref: "C1.1.11",
        ahl: true,
        heading: L("Intracellular and extracellular enzyme catalysis", "細胞内酵素反応と細胞外酵素反応", "細胞內與細胞外酶催化反應"),
        body: L(
          "<p>Enzymes act in two main locations depending on where their substrates are located:</p>" +
          "<ul>" +
          "<li><strong>Intracellular catalysis:</strong> reactions occurring inside cells, often compartmentalised in the cytosol or membrane-bound organelles so enzymes, substrates and optimal pH are concentrated together. Examples include <strong>glycolysis</strong> enzymes in the cytoplasm and <strong>Krebs cycle</strong> enzymes in the mitochondrial matrix.</li>" +
          "<li><strong><span class=\"term\">Extracellular catalysis</span>:</strong> enzymes are synthesised on ribosomes, packaged by the Golgi apparatus and secreted out of cells by exocytosis to digest substrates that are too large to cross the plasma membrane. Two syllabus examples: (1) <strong>chemical digestion in the human gut lumen</strong> (such as amylase, proteases and lipases), and (2) <strong>saprotrophic fungi</strong> secreting hydrolytic enzymes onto dead organic matter and absorbing the soluble products.</li>" +
          "</ul>",
          "<p>酵素は基質のある場所に応じて、主に次の2つの場所で働きます。</p>" +
          "<ul>" +
          "<li><strong>細胞内反応 (intracellular catalysis)：</strong>細胞内部で起こる反応で、酵素・基質・最適 pH を保つために細胞質や細胞小器官に区画化されていることが多くあります。例として、細胞質基質での<strong>解糖系 (glycolysis)</strong> の酵素や、ミトコンドリアのマトリックスでの<strong>クレブス回路 (Krebs cycle)</strong> の酵素があります。</li>" +
          "<li><strong><span class=\"term\">細胞外反応 (extracellular catalysis)</span>：</strong>細胞膜を通過できないほど大きな基質を分解するため、酵素をリボソームで合成してゴルジ体で包装し、エキソサイトーシスで細胞外へ分泌します。シラバス指定の例は2つあります。(1) <strong>ヒトの消化管内腔での化学的消化</strong> (アミラーゼ・プロテアーゼ・リパーゼなど)、(2) <strong>腐生菌類 (saprotrophic fungi)</strong> が枯死有機物へ加水分解酵素を分泌し、可溶性の分解産物を吸収する働きです。</li>" +
          "</ul>",
          "<p>視乎底物所在的位置，酶主要在兩處發揮催化作用：</p>" +
          "<ul>" +
          "<li><strong>細胞內催化 (intracellular catalysis)：</strong>在細胞內部進行的反應，通常區室化於細胞質或細胞器內，以濃縮酶與底物並維持最適 pH。例子包括細胞質中的<strong>糖酵解 (glycolysis)</strong> 酶，以及線粒體基質中的<strong>克雷布斯循環 (Krebs cycle)</strong> 酶。</li>" +
          "<li><strong><span class=\"term\">細胞外催化 (extracellular catalysis)</span>：</strong>當底物太大而無法穿過細胞膜時，細胞會藉胞吐作用把酶分泌到細胞外進行分解。兩個課程例子為：(1) <strong>人類消化道腔內的化學消化</strong> (例如澱粉酶、蛋白酶和脂肪酶)，以及 (2) <strong>腐生真菌 (saprotrophic fungi)</strong> 向死亡有機物分泌水解酶，再吸收可溶的分解產物。</li>" +
          "</ul>"
        )
      },

      /* ---------------------------------------------------------------- C1.1.12 (AHL) */
      {
        ref: "C1.1.12",
        ahl: true,
        heading: L("Metabolic heat generation and thermoregulation", "代謝による熱産生と体温調節", "代謝產熱與體溫調節"),
        body: L(
          "<p>No biological energy conversion is 100% efficient. Every time chemical energy is transferred in metabolic reactions — especially during cellular respiration and ATP hydrolysis — a substantial fraction escapes as <strong>thermal (heat) energy</strong>.</p>" +
          "<ul>" +
          "<li>While cells cannot harness this dissipated heat to drive endergonic chemical work, <strong>endotherms</strong> (mammals and birds) rely on metabolic heat to maintain a high, stable core body temperature so enzymes remain near their optimum temperature even in cold environments.</li>" +
          "<li>When core temperature drops, endotherms increase metabolic heat output — for example by <strong>shivering</strong> (rapid, involuntary skeletal muscle contractions hydrolysing large amounts of ATP) and by elevating respiration rates in metabolically active tissues such as liver and brown adipose tissue.</li>" +
          "</ul>",
          "<p>生物のエネルギー変換はどれも 100% の効率ではありません。細胞呼吸や ATP の加水分解をはじめとする代謝反応で化学エネルギーが変換されるたびに、かなりの割合が<strong>熱エネルギー (heat energy)</strong> として放出されます。</p>" +
          "<ul>" +
          "<li>細胞はこの放出された熱を化学反応のエネルギーとして再利用することはできませんが、<strong>内温動物 (endotherm)</strong> (哺乳類や鳥類) は、寒冷環境でも酵素が最適温度付近で働けるよう、この代謝熱を利用して高い深部体温を一定に保っています。</li>" +
          "<li>深部体温が下がると、内温動物は<strong>ふるえ (shivering)</strong> (大量の ATP を加水分解する急速で不随意的な骨格筋収縮) や、肝臓・褐色脂肪組織など代謝の活発な組織での呼吸速度の上昇によって代謝熱の産生を増やします。</li>" +
          "</ul>",
          "<p>生物體內的能量轉換效率從來不是 100%。每當代謝反應轉移化學能時——尤其是細胞呼吸和 ATP 水解——相當大一部分能量會以<strong>熱能 (heat energy)</strong> 形式釋出。</p>" +
          "<ul>" +
          "<li>雖然細胞無法再用這些散失的熱來推動化學合成反應，但<strong>內溫動物 (endotherm)</strong> (哺乳類和鳥類) 依賴代謝產熱來維持高而穩定的核心體溫，使體內酶即使在寒冷環境中仍能在接近最適溫度的條件下運作。</li>" +
          "<li>當核心體溫下降時，內溫動物會增加代謝產熱——例如透過<strong>寒顫 (shivering)</strong> (骨骼肌快速不自主收縮，水解大量 ATP)，以及提高肝臟和棕色脂肪組織等代謝活躍組織的呼吸速率。</li>" +
          "</ul>"
        )
      },

      /* ---------------------------------------------------------------- C1.1.13 (AHL) */
      {
        ref: "C1.1.13",
        ahl: true,
        heading: L("Linear and cyclical metabolic pathways", "直線状経路と循環状経路", "線性代謝途徑與循環代謝途徑"),
        body: L(
          "<p>Enzymes often operate as multi-step sequences called <strong>metabolic pathways</strong>, which take two principal architectures:</p>" +
          "<table>" +
          "<tr><th>Pathway type</th><th>How it works</th><th>Required IB examples</th></tr>" +
          "<tr><td><strong>Linear pathway</strong></td><td>A chain of reactions converts an initial substrate through intermediates into a distinct end product (A → B → C → D).</td><td><strong>Glycolysis</strong> (6C glucose converted stepwise into two 3C pyruvate molecules); threonine → isoleucine synthesis.</td></tr>" +
          "<tr><td><strong>Cyclical pathway</strong></td><td>A closed loop of reactions in which the final step <strong>regenerates the initial acceptor molecule</strong>, allowing another input molecule to enter the cycle continuously.</td><td><strong>Krebs cycle</strong> (4C acceptor regenerated after oxidising a 2C acetyl group); <strong>Calvin cycle</strong> (5C RuBP regenerated after fixing CO<sub>2</sub>).</td></tr>" +
          "</table>",
          "<p>酵素は多くの場合、多段階の反応列である<strong>代謝経路 (metabolic pathway)</strong> として連携して働き、主に次の2つの型があります。</p>" +
          "<table>" +
          "<tr><th>経路の型</th><th>仕組み</th><th>IB で押さえるべき例</th></tr>" +
          "<tr><td><strong>直線状経路 (Linear pathway)</strong></td><td>最初の基質が中間体を経て、元の物質とは異なる最終生成物へと順に変換される連鎖反応 (A → B → C → D)。</td><td><strong>解糖系 (glycolysis)</strong> (6炭糖のグルコースが段階的に2分子の3炭糖ピルビン酸になる)、トレオニン → イソロイシン合成経路。</td></tr>" +
          "<tr><td><strong>循環状経路 (Cyclical pathway)</strong></td><td>最終段階で<strong>最初の受容体分子が再生される</strong>閉じた輪の反応で、新たな入力分子が繰り返し回路に入れる。</td><td><strong>クレブス回路 (Krebs cycle)</strong> (2C のアセチル基を酸化した後に 4C 受容体が再生)、<strong>カルビン回路 (Calvin cycle)</strong> (CO<sub>2</sub> を固定した後に 5C の RuBP が再生)。</td></tr>" +
          "</table>",
          "<p>酶往往以多步驟序列運作，稱為<strong>代謝途徑 (metabolic pathway)</strong>，主要有兩種結構形式：</p>" +
          "<table>" +
          "<tr><th>途徑類型</th><th>運作方式</th><th>課程必學例子</th></tr>" +
          "<tr><td><strong>線性途徑 (Linear pathway)</strong></td><td>一連串反應把起始底物經中間產物轉化為不同的終產物 (A → B → C → D)。</td><td><strong>糖酵解 (glycolysis)</strong> (6C 葡萄糖逐步轉化為兩個 3C 丙酮酸分子)；蘇氨酸 → 異亮氨酸合成途徑。</td></tr>" +
          "<tr><td><strong>循環途徑 (Cyclical pathway)</strong></td><td>一個閉合的反應環，最後一步會<strong>再生起始受體分子</strong>，讓新的反應物可持續進入循環。</td><td><strong>克雷布斯循環 (Krebs cycle)</strong> (氧化 2C 乙醯基後再生 4C 受體)；<strong>卡爾文循環 (Calvin cycle)</strong> (固定 CO<sub>2</sub> 後再生 5C RuBP)。</td></tr>" +
          "</table>"
        )
      },

      /* ---------------------------------------------------------------- C1.1.14–17 (AHL) */
      {
        ref: "C1.1.14–17",
        ahl: true,
        heading: L("Inhibition and regulation of metabolic pathways", "酵素阻害と代謝経路の調節", "酶抑制與代謝途徑的調控"),
        widget: "enzyme-kinetics",
        widgetOptions: { tab: 1 },
        body: L(
          "<p>Cells and medicines control enzyme activity using inhibitors that interact with enzymes in four distinct ways:</p>" +
          "<ul>" +
          "<li><strong>1. Allosteric sites and reversible non-competitive inhibition (C1.1.14):</strong> an <span class=\"term\">allosteric site</span> is a binding pocket located away from the active site. A <span class=\"term\">non-competitive inhibitor</span> binds reversibly to the allosteric site, inducing a conformational shift that distorts the active site so substrate binding or catalysis fails. Because the inhibitor does not compete for the active site, <strong>increasing [S] cannot overcome the inhibition</strong> — the plateau rate stays permanently lower while the inhibitor is present.</li>" +
          "<li><strong>2. Competitive inhibition (C1.1.15):</strong> a <span class=\"term\">competitive inhibitor</span> resembles the substrate chemically and binds <strong>reversibly to the active site</strong>, blocking substrate access. Raising [S] increases the chance of substrate collisions outcompeting the inhibitor, so at very high [S] the <strong>maximum reaction rate is restored</strong>. <em>Required example:</em> <span class=\"term\">statins</span> competitively inhibit HMG-CoA reductase, slowing liver cholesterol synthesis to lower blood LDL cholesterol.</li>" +
          "<li><strong>3. Feedback (end-product) inhibition (C1.1.16):</strong> prevents wasteful overproduction in metabolic pathways. <em>Required example:</em> in the five-step linear pathway converting <strong>threonine to isoleucine</strong>, excess <strong>isoleucine</strong> (the end product) binds reversibly to an allosteric site on the <strong>first enzyme</strong> in the pathway, shutting down production by non-competitive inhibition. When isoleucine is used up, it dissociates and the pathway restarts.</li>" +
          "<li><strong>4. Mechanism-based irreversible inhibition (C1.1.17):</strong> an inhibitor enters the active site and reacts chemically to form a permanent <strong>covalent bond</strong>, irreversibly destroying catalytic function. <em>Required example:</em> <span class=\"term\">penicillin</span> irreversibly modifies bacterial <span class=\"term\">transpeptidases</span> that cross-link peptidoglycan cell walls; weakened walls burst by <strong>osmotic lysis</strong> as water enters. Bacteria evolve resistance through mutations altering the transpeptidase active site so penicillin binds poorly while cell-wall cross-linking continues.</li>" +
          "</ul>" +
          "<table>" +
          "<tr><th>Inhibition type</th><th>Binding site</th><th>Reversible?</th><th>Effect of high [S]</th><th>Key IB example</th></tr>" +
          "<tr><td><strong>Competitive</strong></td><td>Active site</td><td>Yes</td><td>Restores maximum rate</td><td>Statins inhibiting HMG-CoA reductase</td></tr>" +
          "<tr><td><strong>Non-competitive (allosteric)</strong></td><td>Allosteric site</td><td>Yes</td><td>Does NOT restore maximum rate</td><td>Excess isoleucine inhibiting enzyme 1 of threonine → isoleucine</td></tr>" +
          "<tr><td><strong>Mechanism-based</strong></td><td>Active site (covalent modification)</td><td>No (irreversible)</td><td>Does NOT restore activity</td><td>Penicillin inhibiting bacterial transpeptidases</td></tr>" +
          "</table>" +
          "<p>Test each inhibition mode on the rate-versus-[S] curve and the threonine-to-isoleucine feedback loop in the interactive below.</p>",
          "<p>細胞や医薬品は、次の4つの異なる仕組みをもつ阻害剤によって酵素活性を制御しています。</p>" +
          "<ul>" +
          "<li><strong>1. アロステリック部位と可逆的な非競争的阻害 (C1.1.14)：</strong><span class=\"term\">アロステリック部位 (allosteric site)</span> は活性部位とは別の場所にある結合部位です。<span class=\"term\">非競争的阻害剤 (non-competitive inhibitor)</span> がアロステリック部位に可逆的に結合すると、酵素の立体構造が変化して活性部位がゆがみ、基質の結合や触媒作用が妨げられます。活性部位を奪い合うわけではないため、<strong>基質濃度 [S] を上げても阻害は打ち消されず</strong>、最大反応速度は低いままになります。</li>" +
          "<li><strong>2. 競争的阻害 (C1.1.15)：</strong><span class=\"term\">競争的阻害剤 (competitive inhibitor)</span> は基質と似た構造をもち、<strong>活性部位に可逆的に結合</strong>して基質の侵入を妨げます。[S] を高くすると基質が活性部位をめぐる競争に勝つため、十分に高い [S] では<strong>最大反応速度が回復</strong>します。<em>必須例：</em><span class=\"term\">スタチン (statins)</span> は HMG-CoA 還元酵素を競争的に阻害して肝臓でのコレステロール合成を抑えます。</li>" +
          "<li><strong>3. フィードバック (最終産物) 阻害 (C1.1.16)：</strong>代謝経路での過剰生産を防ぎます。<em>必須例：</em><strong>トレオニンからイソロイシン</strong>を合成する5段階の直線状経路では、最終産物である<strong>イソロイシン</strong>が過剰になると、経路の<strong>最初の酵素</strong>のアロステリック部位に可逆的に結合し、非競争的阻害によって合成を止めます。イソロイシンが消費されると阻害剤は外れ、経路が再開します。</li>" +
          "<li><strong>4. 機構に基づく不可逆的阻害 (C1.1.17)：</strong>阻害剤が活性部位に入って化学反応を起こし、強い<strong>共有結合</strong>をつくって活性部位を不可逆的に破壊します。<em>必須例：</em><span class=\"term\">ペニシリン (penicillin)</span> は細菌のペプチドグリカン細胞壁を架橋する<span class=\"term\">トランスペプチダーゼ (transpeptidase)</span> を不可逆的に阻害し、弱くなった細胞壁は水の浸透流入によって<strong>浸透圧溶解 (osmotic lysis)</strong> を起こします。細菌はトランスペプチダーゼの活性部位を変化させる突然変異によって、ペニシリンが結合しにくい耐性を獲得することがあります。</li>" +
          "</ul>" +
          "<table>" +
          "<tr><th>阻害の種類</th><th>結合部位</th><th>可逆性</th><th>高 [S] の効果</th><th>IB の代表例</th></tr>" +
          "<tr><td><strong>競争的阻害</strong></td><td>活性部位</td><td>可逆的</td><td>最大速度が回復する</td><td>スタチンによる HMG-CoA 還元酵素の阻害</td></tr>" +
          "<tr><td><strong>非競争的阻害 (アロステリック)</strong></td><td>アロステリック部位</td><td>可逆的</td><td>最大速度は回復しない</td><td>過剰イソロイシンによるトレオニン→イソロイシン経路の第一酵素の阻害</td></tr>" +
          "<tr><td><strong>機構に基づく阻害</strong></td><td>活性部位 (共有結合による修飾)</td><td>不可逆的</td><td>活性は回復しない</td><td>ペニシリンによる細菌トランスペプチダーゼの阻害</td></tr>" +
          "</table>" +
          "<p>下のインタラクティブで、各阻害モードによる速度–[S] 曲線の違いやトレオニン→イソロイシンのフィードバック調節を試してみましょう。</p>",
          "<p>細胞和藥物透過四種不同方式控制酶的催化活性：</p>" +
          "<ul>" +
          "<li><strong>1. 別構部位與可逆非競爭性抑制 (C1.1.14)：</strong><span class=\"term\">別構部位 (allosteric site)</span> 是位於活性部位以外的結合位點。<span class=\"term\">非競爭性抑制劑 (non-competitive inhibitor)</span> 可逆地結合到別構部位，誘導酶改變構象並使活性部位變形，令底物結合或催化受阻。由於抑制劑不與底物爭奪活性部位，<strong>提高 [S] 無法解除抑制</strong>，最大反應速率會維持在較低水平。</li>" +
          "<li><strong>2. 競爭性抑制 (C1.1.15)：</strong><span class=\"term\">競爭性抑制劑 (competitive inhibitor)</span> 的形狀與底物相似，能<strong>可逆地結合到活性部位</strong>並阻礙底物進入。提高 [S] 可增加底物與活性部位碰撞的機會從而壓倒抑制劑，因此在極高 [S] 下<strong>最大反應速率可以恢復</strong>。<em>必學例子：</em><span class=\"term\">他汀類藥物 (statins)</span> 競爭性抑制 HMG-CoA 還原酶，減慢肝臟膽固醇合成以降低血液中的 LDL 膽固醇。</li>" +
          "<li><strong>3. 反饋 (終產物) 抑制 (C1.1.16)：</strong>防止細胞在代謝途徑中過度生產而浪費能量與原料。<em>必學例子：</em>在把<strong>蘇氨酸轉化為異亮氨酸</strong>的五步線性途徑中，當終產物<strong>異亮氨酸</strong>過量積聚時，它會可逆地結合到途徑中<strong>第一個酶</strong>的別構部位，透過非競爭性抑制關閉整條途徑；當異亮氨酸被消耗後，它便會脫離，途徑隨即重啟。</li>" +
          "<li><strong>4. 基於機制的不可逆抑制 (C1.1.17)：</strong>抑制劑進入活性部位後發生化學反應，形成永久的<strong>共價鍵</strong>，不可逆地破壞催化功能。<em>必學例子：</em><span class=\"term\">青黴素 (penicillin)</span> 不可逆地修飾細菌的<span class=\"term\">轉肽酶 (transpeptidase)</span>，阻礙肽聚糖細胞壁的交聯；失去強度的細胞壁在水分滲入後會發生<strong>滲透裂解 (osmotic lysis)</strong>。細菌可透過基因突變改變轉肽酶的活性部位而產生抗藥性，令青黴素難以結合但仍能維持細胞壁交聯。</li>" +
          "</ul>" +
          "<table>" +
          "<tr><th>抑制類型</th><th>結合位置</th><th>是否可逆？</th><th>高 [S] 的影響</th><th>IB 核心例子</th></tr>" +
          "<tr><td><strong>競爭性抑制</strong></td><td>活性部位</td><td>是</td><td>恢復最大速率</td><td>他汀類藥物抑制 HMG-CoA 還原酶</td></tr>" +
          "<tr><td><strong>非競爭性抑制 (別構)</strong></td><td>別構部位</td><td>是</td><td>不能恢復最大速率</td><td>過量異亮氨酸抑制蘇氨酸→異亮氨酸的第一個酶</td></tr>" +
          "<tr><td><strong>基於機制的抑制</strong></td><td>活性部位 (共價修飾)</td><td>否 (不可逆)</td><td>不能恢復活性</td><td>青黴素抑制細菌轉肽酶</td></tr>" +
          "</table>" +
          "<p>使用下方的互動模擬器比較各類抑制對速率–[S] 曲線的影響，並測試蘇氨酸轉化為異亮氨酸的反饋迴路。</p>"
        ),
        examTip: L(
          "On a rate vs [S] graph, look at the plateau at high [S]: if the inhibited curve climbs back up to the same maximum rate as the uninhibited enzyme, inhibition is competitive; if it plateaus lower, inhibition is non-competitive.",
          "反応速度と [S] のグラフでは、高 [S] でのプラトーに注目します。阻害ありの曲線が阻害なしと同じ最大速度まで追いつけば競争的阻害、低い値で頭打ちになれば非競争的阻害です。",
          "在速率對 [S] 的曲線圖中，留意高 [S] 處的平台期：若受抑制曲線在極高 [S] 下能回升至與無抑制酶相同的最大速率，便是競爭性抑制；若平台期較低，便是非競爭性抑制。"
        )
      }
    ],

    natureOfScience: [
      L(
        "<strong>Quantitative measurements versus qualitative models:</strong> Enzyme kinetics experiments generate quantitative data (such as volume of gas released per second or change in absorbance per minute), whereas the induced-fit hypothesis is a qualitative structural model explaining how active sites weaken substrate bonds. Quantitative assays test model predictions, while structural imaging refines the model.",
        "<strong>定量測定と定性的モデル：</strong>酵素反応速度の実験は定量データ (毎秒発生する気体の体積や毎分の吸光度変化など) を生み出しますが、誘導適合説は活性部位が基質の結合を弱める仕組みを説明する定性的な構造モデルです。定量的な測定がモデルの予測を検証し、構造解析がモデルを洗練させます。",
        "<strong>定量數據與定性模型：</strong>酶動力學實驗產生定量數據 (例如每秒釋出的氣體體積或每分鐘的吸光度變化)，而誘導契合假說則是解釋活性部位如何削弱底物鍵的定性結構模型。定量測定可檢驗模型的預測，而結構分析則不斷完善該模型。"
      ),
      L(
        "<strong>Variable control and repeats in enzyme assays:</strong> Because catalysis is highly sensitive to temperature, pH, enzyme concentration and substrate concentration, valid assays isolate one independent variable, strictly control all other variables using buffers and water baths, and use replicate trials at each condition to evaluate random error and calculate reliable mean rates.",
        "<strong>酵素アッセイにおける変数制御と反復測定：</strong>触媒作用は温度・pH・酵素濃度・基質濃度にきわめて敏感であるため、妥当な実験では独立変数を1つに絞り、緩衝液やウォーターバスで他の変数を厳密に一定に保ち、各条件で反復測定 (repeats) を行って偶然誤差を評価し、信頼できる平均速度を求めます。",
        "<strong>酶實驗中的變量控制與重複試驗：</strong>由於催化速率對溫度、pH、酶濃度和底物濃度高度敏感，有效的實驗必須只改變一個自變量，利用緩衝溶液和水浴嚴格控制其餘變量，並在每個條件下進行多次重複試驗 (repeats)，以評估隨機誤差及計算可靠的平均速率。"
      )
    ],

    keyTerms: [
      {
        term: L("enzyme", "酵素", "酶"),
        def: L("A globular protein that acts as a biological catalyst, speeding up a chemical reaction without being consumed.", "反応で消費されることなく化学反応の速度を速める、球状タンパク質からなる生体触媒。", "作為生物催化劑的球狀蛋白質，能加快化學反應速率而自身不被消耗。"),
        ahl: false
      },
      {
        term: L("metabolism", "代謝", "代謝"),
        def: L("The web of all enzyme-catalysed chemical reactions occurring within a cell or organism.", "細胞または生物体内で起こる、すべての酵素触媒化学反応の網の目。", "細胞或生物體內所有由酶催化的化學反應網絡。"),
        ahl: false
      },
      {
        term: L("anabolism", "同化", "合成代謝"),
        def: L("Enzyme-catalysed reactions that build larger macromolecules from smaller monomers by condensation, requiring energy (typically ATP).", "縮合反応によって小さな単量体から大きな高分子を合成し、エネルギー (通常は ATP) を必要とする酵素反応。", "透過縮合反應由細小單體建構較大大分子的酶催化反應，需要能量 (通常由 ATP 提供)。"),
        ahl: false
      },
      {
        term: L("catabolism", "異化", "分解代謝"),
        def: L("Enzyme-catalysed reactions that break down larger macromolecules into smaller molecules by hydrolysis or oxidation, releasing energy.", "加水分解や酸化によって大きな高分子を小さな分子へ分解し、エネルギーを放出する酵素反応。", "透過水解或氧化把較大的大分子分解成較小分子的酶催化反應，並釋出能量。"),
        ahl: false
      },
      {
        term: L("active site", "活性部位", "活性部位"),
        def: L("The specific pocket or cleft on the surface of a globular enzyme where the substrate binds and catalysis takes place.", "球状酵素の表面にあり、基質が結合して触媒作用が起こる特定のくぼみ。", "球狀酶表面上供底物結合並進行催化的特定口袋或凹槽。"),
        ahl: false
      },
      {
        term: L("substrate", "基質", "底物"),
        def: L("The specific reactant molecule that binds to an enzyme's active site and is converted into product.", "酵素の活性部位に結合し、生成物へ変換される特定の反応物分子。", "結合到酶的活性部位並轉化為生成物的特定反應物分子。"),
        ahl: false
      },
      {
        term: L("induced fit", "誘導適合", "誘導契合"),
        def: L("Binding interaction in which substrate entry causes conformational changes in both the active site and the substrate, straining substrate bonds and lowering activation energy.", "基質の結合によって活性部位と基質の双方に立体構造変化が生じ、基質の結合にひずみを生じさせて活性化エネルギーを下げる結合様式。", "底物進入時誘導活性部位與底物兩者均改變構象的結合機制，可拉緊底物鍵並降低活化能。"),
        ahl: false
      },
      {
        term: L("activation energy", "活性化エネルギー", "活化能"),
        def: L("The minimum energy required for colliding reactant molecules to reach the transition state and react (E<sub>a</sub>); lowered by enzymes.", "衝突する反応物分子が遷移状態に達して反応するために必要な最小限のエネルギー (E<sub>a</sub>)。酵素によって低下する。", "碰撞的反應物分子達到過渡態並發生反應所需的最低能量 (E<sub>a</sub>)；酶能降低此能量。"),
        ahl: false
      },
      {
        term: L("denaturation", "変性", "變性"),
        def: L("Loss of an enzyme's 3-D conformation and active-site shape caused by high temperature or extreme pH disrupting weak interactions, without breaking peptide bonds.", "高温や極端な pH によって弱い相互作用が切れ、ペプチド結合は切れないまま酵素の立体構造と活性部位の形が失われる現象。", "因高溫或極端 pH 破壞弱相互作用，使酶失去三維構象和活性部位形狀的過程，但肽鍵不會斷裂。"),
        ahl: false
      },
      {
        term: L("immobilised enzyme", "固定化酵素", "固定化酶"),
        def: L("An enzyme attached to or trapped inside an inert matrix so substrate solution can flow past it for continuous, reusable catalysis.", "不活性な担体に結合または閉じ込められ、基質溶液を流して連続的かつ繰り返し反応に利用できる酵素。", "附着於或包埋在惰性基質中的酶，讓底物溶液流過以實現連續且可重複使用的催化作用。"),
        ahl: false
      },
      {
        term: L("extracellular enzyme", "細胞外酵素", "細胞外酶"),
        def: L("An enzyme secreted out of a cell by exocytosis to catalyse reactions outside the cell, such as gut digestive enzymes or fungal saprotrophic enzymes.", "エキソサイトーシスで細胞外へ分泌され、消化管の消化酵素や腐生菌類の酵素のように細胞外で反応を触媒する酵素。", "透過胞吐作用分泌到細胞外進行催化的酶，例如消化道內的消化酶或腐生真菌分泌的酶。"),
        ahl: true
      },
      {
        term: L("allosteric site", "アロステリック部位", "別構部位"),
        def: L("A binding site on an enzyme separate from the active site where regulatory molecules or non-competitive inhibitors bind to alter enzyme shape.", "活性部位とは別の酵素上の結合部位で、調節分子や非競争的阻害剤が結合して酵素の立体構造を変える場所。", "酶上位於活性部位以外的結合位點，調控分子或非競爭性抑制劑可結合此處以改變酶的構象。"),
        ahl: true
      },
      {
        term: L("competitive inhibition", "競争的阻害", "競爭性抑制"),
        def: L("Reversible binding of an inhibitor structurally similar to the substrate at the active site; overcome by high substrate concentration (e.g. statins).", "基質と似た構造をもつ阻害剤が活性部位に可逆的に結合すること。高濃度の基質で克服できる (例：スタチン)。", "結構與底物相似的抑制劑可逆地結合於活性部位；可透過提高底物濃度克服 (例如他汀類藥物)。"),
        ahl: true
      },
      {
        term: L("non-competitive inhibition", "非競争的阻害", "非競爭性抑制"),
        def: L("Reversible binding of an inhibitor at an allosteric site, changing active-site shape so higher substrate concentration cannot restore maximum rate.", "阻害剤がアロステリック部位に可逆的に結合して活性部位の形を変える阻害。基質濃度を上げても最大反応速度は回復しない。", "抑制劑可逆地結合於別構部位，改變活性部位形狀，因此提高底物濃度亦不能恢復最大速率。"),
        ahl: true
      },
      {
        term: L("feedback inhibition", "フィードバック阻害", "反饋抑制"),
        def: L("Regulation of a metabolic pathway in which an accumulating end product allosterically inhibits the first enzyme of the pathway (e.g. isoleucine in threonine → isoleucine).", "代謝経路の最終産物が蓄積すると、その経路の最初の酵素をアロステリックに阻害する調節機構 (例：トレオニン→イソロイシン経路のイソロイシン)。", "代謝途徑的調控機制：當終產物積聚過多時，會以別構方式抑制該途徑的第一個酶 (例如蘇氨酸→異亮氨酸途徑中的異亮氨酸)。"),
        ahl: true
      },
      {
        term: L("mechanism-based inhibition", "機構に基づく阻害", "基於機制的抑制"),
        def: L("Irreversible enzyme inactivation caused by an inhibitor chemically modifying the active site via covalent bonding (e.g. penicillin inhibiting transpeptidase).", "阻害剤が活性部位と共有結合をつくって化学修飾し、酵素を不可逆的に失活させる阻害 (例：ペニシリンによるトランスペプチダーゼ阻害)。", "抑制劑進入活性部位並透過共價鍵化學修飾該處，導致酶不可逆失活 (例如青黴素抑制轉肽酶)。"),
        ahl: true
      },
      {
        term: L("transpeptidase", "トランスペプチダーゼ", "轉肽酶"),
        def: L("Bacterial enzyme that cross-links peptidoglycan chains in the cell wall; irreversibly inhibited by penicillin unless mutated in resistant bacteria.", "細菌の細胞壁のペプチドグリカン鎖を架橋する酵素。耐性菌で変異していない限りペニシリンによって不可逆的に阻害される。", "催化細菌細胞壁肽聚糖鏈交聯的酶；除非在抗藥性細菌中發生突變，否則會被青黴素不可逆抑制。"),
        ahl: true
      }
    ],

    misconceptions: [
      {
        wrong: L("An enzyme's active site is a completely rigid lock that fits the substrate without changing shape.", "酵素の活性部位は完全に硬い鍵穴であり、形を変えずに基質とぴったり合う。", "酶的活性部位是一把完全剛性的鎖，無須改變形狀就能與底物配合。"),
        right: L("By the induced-fit model, binding causes conformational changes in both the active site and the substrate, straining substrate bonds and lowering E<sub>a</sub>.", "誘導適合モデルでは、結合時に活性部位と基質の両方が立体構造を変え、基質の結合にひずみを生じさせて E<sub>a</sub> を下げます。", "根據誘導契合模型，結合時活性部位和底物兩者都會發生構象改變，拉緊底物鍵並降低 E<sub>a</sub>。")
      },
      {
        wrong: L("Enzymes increase the total product yield or change ΔH, and are gradually used up as they work.", "酵素は最終的な生成物量や ΔH を増やし、反応が進むにつれて少しずつ消費される。", "酶會增加最終生成物總量或改變 ΔH，而且在催化過程中會逐漸被消耗。"),
        right: L("Enzymes lower activation energy (E<sub>a</sub>) so equilibrium is reached faster, without changing ΔH or final yield, and emerge unchanged to be reused.", "酵素は活性化エネルギー (E<sub>a</sub>) を下げて平衡に達するのを速めますが、ΔH や最終収量は変えず、自身も変化せずに再利用されます。", "酶只降低活化能 (E<sub>a</sub>) 以更快達至平衡，不改變 ΔH 或最終產量，且自身保持不變並可重複使用。")
      },
      {
        wrong: L("High temperatures or extreme pH 'kill' enzymes or break their peptide bonds.", "高温や極端な pH によって酵素は「死ぬ」、あるいはペプチド結合が切れる。", "高溫或極端 pH 會「殺死」酶，或破壞它們的肽鍵。"),
        right: L("Enzymes are molecules, not living cells, so they cannot die. Denaturation disrupts weak hydrogen and ionic bonds to alter the active site while leaving covalent peptide bonds intact.", "酵素は細胞ではなく分子なので死ぬことはありません。変性は弱い水素結合やイオン結合を切って活性部位の形を変えますが、共有結合であるペプチド結合は切れません。", "酶是分子而非活細胞，不會死亡。變性破壞的是弱氫鍵和離子鍵從而改變活性部位形狀，共價肽鍵則保持完整。")
      },
      {
        wrong: L("Increasing substrate concentration always keeps increasing the rate of reaction indefinitely.", "基質濃度を上げ続ければ、反応速度はどこまでも上がり続ける。", "只要不斷提高底物濃度，反應速率就會無限地持續上升。"),
        right: L("Once all enzyme active sites are saturated with substrate, enzyme concentration becomes limiting and the rate reaches a plateau.", "すべての活性部位が基質で飽和すると酵素濃度が制限要因となり、反応速度はプラトー (頭打ち) に達します。", "當所有活性部位都被底物飽和後，酶濃度成為限制因素，反應速率會達至平台期。")
      },
      {
        wrong: L("Adding excess substrate restores the maximum rate for both competitive and non-competitive inhibitors.", "競争的阻害でも非競争的阻害でも、基質を大量に加えれば最大反応速度が回復する。", "無論是競爭性抑製還是非競爭性抑制，只要加入過量底物都能恢復最大反應速率。"),
        right: L("High [S] only outcompetes a competitive inhibitor at the active site; a non-competitive inhibitor binds an allosteric site, so the maximum rate remains lowered.", "高い [S] で打ち勝てるのは活性部位を奪い合う競争的阻害だけです。非競争的阻害はアロステリック部位に結合するため、最大速度は低下したままです。", "高 [S] 只能壓倒在活性部位競爭的競爭性抑制劑；非競爭性抑制劑結合在別構部位，因此最大速率仍維持在較低水平。")
      }
    ],

    beyondSyllabus: [
      L("You do not need the <strong>Michaelis–Menten equation</strong> or calculations and derivations of <em>K</em><sub>m</sub> and <em>V</em><sub>max</sub>.",
        "<strong>ミカエリス・メンテンの式 (Michaelis–Menten equation)</strong> や <em>K</em><sub>m</sub>・<em>V</em><sub>max</sub> の計算・導出は不要です。",
        "你不需要認識<strong>米氏方程 (Michaelis–Menten equation)</strong>，也不用計算或推導 <em>K</em><sub>m</sub> 和 <em>V</em><sub>max</sub>。"),
      L("You do not need <strong>Lineweaver–Burk</strong> double-reciprocal plots; qualitative interpretation of rate-versus-[S] curves is sufficient.",
        "<strong>ラインウィーバー・バークの両逆数プロット (Lineweaver–Burk plot)</strong> は不要です。反応速度と [S] の曲線を定性的に読み取れれば十分です。",
        "你不需要學習 <strong>Lineweaver–Burk 雙倒數圖</strong>；能定性解讀反應速率對 [S] 的曲線便足夠。"),
      L("You do not need <strong>uncompetitive</strong> or <strong>mixed inhibition</strong> — IB Biology covers only competitive, reversible non-competitive (allosteric) and mechanism-based irreversible inhibition.",
        "<strong>不競争的阻害 (uncompetitive inhibition)</strong> や<strong>混合型阻害 (mixed inhibition)</strong> は範囲外です。IB では競争的・可逆的非競争的 (アロステリック)・機構に基づく不可逆的阻害のみを扱います。",
        "你不需要認識<strong>反競爭性抑制 (uncompetitive inhibition)</strong> 或<strong>混合型抑制 (mixed inhibition)</strong>——IB 生物只涵蓋競爭性、可逆非競爭性 (別構) 及基於機制的不可逆抑制。"),
      L("You do not need to name all five enzymes or intermediates in the <strong>threonine-to-isoleucine pathway</strong> — only that excess isoleucine allosterically inhibits the first enzyme.",
        "<strong>トレオニンからイソロイシンへの経路</strong>にある5つの酵素や中間体の名称をすべて覚える必要はありません。過剰なイソロイシンが最初の酵素をアロステリックに阻害する点のみを押さえましょう。",
        "你不需要背誦<strong>蘇氨酸轉化為異亮氨酸途徑</strong>中的全部五種酶或中間產物名稱——只需知道過量異亮氨酸會以別構方式抑制第一個酶。"),
      L("You do not need the detailed reaction chemistry of <strong>HMG-CoA reductase</strong> or the molecular structures of statins or penicillin beyond their inhibition mechanisms.",
        "<strong>HMG-CoA 還元酵素</strong>の詳しい反応化学や、スタチン・ペニシリンの化学構造の詳細は不要です。阻害の仕組みのみを理解しましょう。",
        "你不需要學習 <strong>HMG-CoA 還原酶</strong>的詳細反應化學，或他汀類藥物與青黴素的分子結構細節，只需掌握它們的抑制機制。")
    ],

    links: [
      {
        to: "B1.2",
        why: L("Enzymes are globular proteins whose 3-D active sites depend on R-group interactions and are disrupted by denaturation.",
          "酵素は球状タンパク質であり、立体的な活性部位は R 基間の相互作用によって保たれ、変性で破壊される (B1.2)。",
          "酶是球狀蛋白質，其三維活性部位依賴 R 基之間的相互作用維持，並在變性時被破壞 (B1.2)。")
      },
      {
        to: "C1.2",
        why: L("Glycolysis (linear, cytosolic) and the Krebs cycle (cyclical, mitochondrial matrix) are enzyme-catalysed pathways generating ATP and metabolic heat.",
          "解糖系 (直線状・細胞質) とクレブス回路 (循環状・ミトコンドリアマトリックス) は、ATP と代謝熱を生み出す酵素反応経路である (C1.2)。",
          "糖酵解 (線性、細胞質) 和克雷布斯循環 (循環、線粒體基質) 都是由酶催化的途徑，產生 ATP 與代謝熱 (C1.2)。")
      },
      {
        to: "C1.3",
        why: L("The Calvin cycle is a cyclical metabolic pathway in chloroplasts whose enzymes fix CO<sub>2</sub> and regenerate the 5C acceptor RuBP.",
          "カルビン回路は葉緑体で起こる循環状の代謝経路であり、酵素によって CO<sub>2</sub> を固定して 5C 受容体 RuBP を再生する (C1.3)。",
          "卡爾文循環是葉綠體中的循環代謝途徑，其中的酶固定 CO<sub>2</sub> 並再生 5C 受體 RuBP (C1.3)。")
      },
      {
        to: "C4.2",
        why: L("Imperfect energy conversion in enzyme-catalysed metabolism releases heat energy that cannot be recycled across trophic levels.",
          "酵素が触媒する代謝における不完全なエネルギー変換は熱エネルギーを放出し、これは栄養段階間で再利用できない (C4.2)。",
          "酶催化代謝中的不完全能量轉換會釋出熱能，而熱能無法在各營養級之間循環再用 (C4.2)。")
      },
      {
        to: "D4.1",
        why: L("Mutations altering bacterial transpeptidase active sites confer penicillin resistance and spread through populations by natural selection.",
          "細菌のトランスペプチダーゼの活性部位を変える突然変異はペニシリン耐性を生み、自然選択によって集団に広がる (D4.1)。",
          "改變細菌轉肽酶活性部位的突變會帶來青黴素抗藥性，並透過自然選擇在種群中擴散 (D4.1)。")
      }
    ],

    questions: [
      /* q01: SL MCQ (diff 1) */
      {
        id: "c1-1-q01", type: "mcq", ahl: false, difficulty: 1, ref: "C1.1.3", paper: "1A",
        stem: L(
          "Which process is an example of an anabolic reaction?",
          "同化反応 (anabolic reaction) の例はどれか。",
          "下列哪項是合成代謝反應 (anabolic reaction) 的例子？"
        ),
        options: [
          L("Hydrolysis of starch into maltose in the small intestine", "小腸でのデンプンからマルトースへの加水分解", "小腸內澱粉水解成麥芽糖"),
          L("Oxidation of glucose to carbon dioxide and water in respiration", "呼吸におけるグルコースから二酸化炭素と水への酸化", "呼吸作用中葡萄糖氧化成二氧化碳和水"),
          L("Synthesis of glycogen from glucose molecules in liver cells", "肝細胞でのグルコース分子からのグリコーゲン合成", "肝細胞內由葡萄糖分子合成糖原"),
          L("Breakdown of polypeptides into amino acids by protease enzymes", "プロテアーゼによるポリペプチドからアミノ酸への分解", "蛋白酶把多肽分解成氨基酸")
        ],
        answer: 2,
        explanation: L(
          "C is correct: joining glucose monomers into glycogen by condensation builds a larger macromolecule and requires energy (ATP), which defines anabolism. A, B and D are all catabolic breakdown processes that release energy.",
          "C が正解です。グルコース単量体を縮合反応でつないでグリコーゲンをつくる反応は、より大きな高分子を合成しエネルギー (ATP) を必要とするため同化反応です。A・B・D はいずれもエネルギーを放出する異化 (分解) 反応です。",
          "C 正確：透過縮合反應把葡萄糖單體連成糖原，是建構較大大分子且需要能量 (ATP) 的過程，屬於合成代謝。A、B 和 D 均是釋出能量的分解代謝過程。"
        )
      },

      /* q02: SL MCQ (diff 1) */
      {
        id: "c1-1-q02", type: "mcq", ahl: false, difficulty: 1, ref: "C1.1.5", paper: "1A",
        stem: L(
          "According to the induced-fit model, what happens when a substrate binds to an enzyme's active site?",
          "誘導適合モデルによると、基質が酵素の活性部位に結合すると何が起こるか。",
          "根據誘導契合模型，當底物結合到酶的活性部位時會發生甚麼事？"
        ),
        options: [
          L("The active site remains completely rigid like a metal lock while the substrate breaks apart spontaneously.", "活性部位は金属製の鍵穴のように完全に硬いまま動かず、基質が自然に分解する。", "活性部位像金屬鎖一樣保持完全剛性，底物自行分解。"),
          L("Both the active site and the substrate undergo slight conformational changes that strain substrate bonds and lower activation energy.", "活性部位と基質の両方がわずかに立体構造を変え、基質の結合にひずみを生じさせて活性化エネルギーを下げる。", "活性部位和底物兩者都發生輕微構象改變，拉緊底物鍵並降低活化能。"),
          L("The covalent peptide bonds in the active site break permanently to release the products.", "生成物を放出するために、活性部位の共有結合であるペプチド結合が永久に切れる。", "活性部位中的共價肽鍵永久斷裂以釋出生成物。"),
          L("The enzyme transfers chemical energy to the products so ΔH becomes more negative.", "酵素が生成物に化学エネルギーを与えるため、ΔH がより負の値になる。", "酶向生成物轉移化學能，使 ΔH 變得更負。")
        ],
        answer: 1,
        explanation: L(
          "B is correct: induced fit involves reciprocal conformational adjustments that stress substrate bonds toward the transition state, lowering E<sub>a</sub>. A describes the outdated rigid lock-and-key picture; C confuses catalysis with peptide hydrolysis; D is wrong because enzymes never change ΔH.",
          "B が正解です。誘導適合では双方の構造が変化して基質の結合にひずみを与え、遷移状態に近づけて E<sub>a</sub> を下げます。A は古い硬直な鍵と鍵穴モデル、C はペプチド結合の切断と混同、D は酵素が ΔH を変えないという原則に反しています。",
          "B 正確：誘導契合涉及雙方的構象微調，使底物化學鍵受張力而更接近過渡態，從而降低 E<sub>a</sub>。A 描述過時的剛性鎖鑰模型；C 把催化誤當成肽鍵水解；D 錯誤，因為酶不會改變 ΔH。"
        )
      },

      /* q03: SL MULTI (diff 2) */
      {
        id: "c1-1-q03", type: "multi", ahl: false, difficulty: 2, ref: "C1.1.1–2, C1.1.10", paper: "1A",
        stem: L(
          "Which statements accurately describe enzyme-catalysed reactions? Select all that apply.",
          "酵素が触媒する反応について正しく述べているものをすべて選べ。",
          "下列哪些陳述準確描述酶催化反應？(選出所有適用者)"
        ),
        options: [
          L("Enzymes lower the activation energy (E<sub>a</sub>) required to reach the transition state.", "酵素は遷移状態に達するのに必要な活性化エネルギー (E<sub>a</sub>) を下げる。", "酶降低達到過渡態所需的活化能 (E<sub>a</sub>)。"),
          L("Enzymes shift the net energy change (ΔH) of a reaction so products always contain less energy.", "酵素は反応の正味のエネルギー変化 (ΔH) を変え、生成物のエネルギーを常に低くする。", "酶改變反應的淨能量變化 (ΔH)，使生成物永遠含有更少能量。"),
          L("An enzyme emerges unchanged after catalysis and can be reused repeatedly.", "酵素は触媒反応の後に変化しないまま戻り、繰り返し再利用できる。", "酶在催化反應後保持不變，可重複使用。"),
          L("Enzymes control which pathways operate within the interconnected web of cellular metabolism.", "酵素は、相互につながった細胞代謝の網の目の中でどの経路が働くかを制御する。", "酶控制在互相連結的細胞代謝網絡中哪些途徑會運作。")
        ],
        answer: [0, 2, 3],
        explanation: L(
          "A, C and D are all correct properties of enzymes (C1.1.1, C1.1.2, C1.1.10). B is false: enzymes lower E<sub>a</sub> without altering reactant or product energies, so ΔH remains identical.",
          "A・C・D はいずれも酵素の正しい特徴です (C1.1.1、C1.1.2、C1.1.10)。B は誤りで、酵素は反応物や生成物のエネルギーを変えないため ΔH は同じままです。",
          "A、C 和 D 都是酶的正確特徵 (C1.1.1、C1.1.2、C1.1.10)。B 錯誤：酶不會改變反應物或生成物的能量，因此 ΔH 保持不變。"
        )
      },

      /* q04: SL ORDER (diff 2) */
      {
        id: "c1-1-q04", type: "order", ahl: false, difficulty: 2, ref: "C1.1.5–6", paper: "1A",
        stem: L(
          "Arrange the stages of an enzyme-catalysed reaction in aqueous solution in the correct chronological sequence.",
          "水溶液中で起こる酵素触媒反応の段階を、正しい時系列順に並べよ。",
          "把水溶液中酶催化反應的各個階段按正確的時間先後次序排列。"
        ),
        items: [
          L("Random thermal motion causes a substrate molecule to collide with the active site in the correct orientation.", "ランダムな熱運動によって、基質分子が正しい向きで活性部位に衝突する。", "隨機熱運動使底物分子以正確方向碰撞活性部位。"),
          L("Weak interactions between substrate and R-groups induce conformational changes in both the active site and the substrate.", "基質と R 基の間の弱い相互作用が、活性部位と基質の双方に立体構造変化を誘導する。", "底物與 R 基之間的微弱相互作用誘導活性部位和底物兩者發生構象改變。"),
          L("Substrate bonds are strained and weakened, lowering the activation energy so products form.", "基質の結合にひずみが生じて弱まり、活性化エネルギーが下がって生成物がつくられる。", "底物的化學鍵受到拉緊而變弱，活化能降低並形成生成物。"),
          L("Products detach from the active site and the enzyme returns to its original shape for reuse.", "生成物が活性部位から離れ、酵素は元の形に戻って再利用される。", "生成物從活性部位脫離，酶恢復原狀以便重複使用。")
        ],
        explanation: L(
          "Catalysis starts with random collision in the correct orientation, followed by induced-fit shape changes, bond straining and product formation, and finally release of products leaving the enzyme unchanged.",
          "触媒作用は、正しい向きでのランダムな衝突から始まり、誘導適合による構造変化、結合のひずみと生成物の形成を経て、生成物が離れて酵素が元に戻る順に進みます。",
          "催化始於正確方向的隨機碰撞，繼而透過誘導契合改變構象、拉緊化學鍵並形成生成物，最後生成物脫離而酶恢復原狀。"
        )
      },

      /* q05: SL MATCH (diff 1) */
      {
        id: "c1-1-q05", type: "match", ahl: false, difficulty: 1, ref: "C1.1.3, C1.1.6–7", paper: "1A",
        stem: L(
          "Match each enzyme or metabolic concept to its correct description.",
          "酵素または代謝に関する各概念を、正しい説明と組み合わせよ。",
          "把每個酶或代謝概念與其正確描述配對。"
        ),
        pairs: [
          {
            left: L("Anabolic reaction", "同化反応", "合成代謝反應"),
            right: L("Condensation joining monomers, requiring ATP", "単量体を縮合でつなぎ、ATP を必要とする反応", "透過縮合連接單體，需要消耗 ATP")
          },
          {
            left: L("Catabolic reaction", "異化反応", "分解代謝反應"),
            right: L("Hydrolysis splitting polymers, releasing energy", "重合体を加水分解で分け、エネルギーを放出する反応", "透過水解拆開聚合物，釋出能量")
          },
          {
            left: L("Denaturation", "変性", "變性"),
            right: L("Disruption of weak bonds changing active-site 3-D shape", "弱い結合の切断により活性部位の立体構造が変わること", "弱鍵被破壞而改變活性部位的三維形狀")
          },
          {
            left: L("Immobilised enzyme", "固定化酵素", "固定化酶"),
            right: L("Catalyst anchored in beads or membranes so substrate flows past", "ビーズや膜に固定され、基質溶液を流して反応させる触媒", "固定在珠粒或膜上的催化劑，讓底物溶液流過")
          }
        ],
        explanation: L(
          "Anabolism builds up via condensation using energy; catabolism breaks down via hydrolysis releasing energy; denaturation alters 3-D active-site shape by breaking weak bonds; immobilisation anchors the enzyme for continuous industrial use.",
          "同化はエネルギーを使う縮合、異化はエネルギーを出す加水分解、変性は弱い結合が切れて活性部位の立体構造が崩れる現象、固定化は連続利用のために酵素を固定する技術です。",
          "合成代謝以縮合建構大分子並耗能；分解代謝以水解拆解並釋能；變性因弱鍵斷裂而改變活性部位三維形狀；固定化則把酶固定以便工業連續使用。"
        )
      },

      /* q06: SL SHORT Paper 2 (diff 2) */
      {
        id: "c1-1-q06", type: "short", ahl: false, difficulty: 2, ref: "C1.1.7", paper: "2",
        commandTerm: "Explain", marks: 4,
        stem: L(
          "Explain how exposing a digestive enzyme to an extreme pH reduces its catalytic activity.",
          "消化酵素を極端な pH にさらすと触媒活性が低下する理由を説明せよ。",
          "解釋為何把消化酶暴露在極端 pH 環境中會降低其催化活性。"
        ),
        markscheme: [
          L("Extreme pH alters the H<sup>+</sup> (or OH<sup>−</sup>) concentration around the enzyme", "極端な pH は酵素周囲の H<sup>+</sup> (または OH<sup>−</sup>) 濃度を変化させる", "極端 pH 會改變酶周圍的 H<sup>+</sup> (或 OH<sup>−</sup>) 濃度"),
          L("This changes the electrical charges / ionisation of acidic and basic R-groups", "これにより酸性・塩基性の R 基の電荷・電離状態が変わる", "這會改變酸性和鹼性 R 基的電荷／電離狀態"),
          L("Ionic bonds (and hydrogen bonds) maintaining the 3-D tertiary structure break", "三次構造の立体形を保つイオン結合 (および水素結合) が切れる", "維持三級三維結構的離子鍵 (及氫鍵) 斷裂"),
          L("The shape of the active site changes (denaturation), so the substrate can no longer bind by induced fit", "活性部位の形が変わり (変性)、基質が誘導適合で結合できなくなる", "活性部位的形狀改變 (變性)，底物無法再透過誘導契合結合"),
          L("Peptide bonds are not broken (credit as extra precision)", "ペプチド結合は切れない (正確さへの加点)", "肽鍵沒有被破壞 (額外準確描述)")
        ],
        modelAnswer: L(
          "An extreme pH alters the H<sup>+</sup> concentration around the enzyme, which changes the charges on acidic and basic R-groups. This breaks the ionic bonds and disrupts hydrogen bonds holding the enzyme's 3-D structure. As a result, the enzyme denatures and the active site changes shape so the substrate can no longer fit properly, while covalent peptide bonds remain intact.",
          "極端な pH は酵素周囲の H<sup>+</sup> 濃度を変え、酸性・塩基性 R 基の電荷を変化させる。これにより酵素の立体構造を保つイオン結合が切れ、水素結合も乱れる。その結果、酵素は変性して活性部位の形が変わり基質が適合できなくなるが、共有結合のペプチド結合は切れない。",
          "極端 pH 改變酶周圍的 H<sup>+</sup> 濃度，從而改變酸性和鹼性 R 基的電荷。這會破壞維持酶三維結構的離子鍵並干擾氫鍵，結果酶發生變性，活性部位形狀改變使底物不能再配合，而共價肽鍵則保持完整。"
        )
      },

      /* q07: SL SHORT Paper 1B DATA TABLE (diff 2) */
      {
        id: "c1-1-q07", type: "short", ahl: false, difficulty: 2, ref: "C1.1.9", paper: "1B",
        commandTerm: "Calculate", marks: 4,
        data: L(
          "<p>A student mixed catalase extract with excess hydrogen peroxide (H<sub>2</sub>O<sub>2</sub>) in a flask buffered at pH 7.0 and kept at 25 °C. The volume of oxygen gas collected in a gas syringe was recorded every 15 s (illustrative data).</p>" +
          "<table><tr><th>Time / s</th><th>0</th><th>15</th><th>30</th><th>45</th><th>60</th><th>75</th><th>90</th></tr>" +
          "<tr><td><strong>O<sub>2</sub> volume / cm<sup>3</sup></strong></td><td>0.0</td><td>12.0</td><td>24.0</td><td>31.5</td><td>35.0</td><td>36.0</td><td>36.0</td></tr></table>",
          "<p>ある生徒が pH 7.0 の緩衝液と 25 °C に保ったフラスコ内で、カタラーゼ抽出液と過酸化水素 (H<sub>2</sub>O<sub>2</sub>) を混合し、ガスシリンジに集まった酸素の体積を 15 秒ごとに記録した (説明用のデータ)。</p>" +
          "<table><tr><th>時間 / s</th><th>0</th><th>15</th><th>30</th><th>45</th><th>60</th><th>75</th><th>90</th></tr>" +
          "<tr><td><strong>O<sub>2</sub> 体積 / cm<sup>3</sup></strong></td><td>0.0</td><td>12.0</td><td>24.0</td><td>31.5</td><td>35.0</td><td>36.0</td><td>36.0</td></tr></table>",
          "<p>一名學生在 pH 7.0 緩衝液及 25 °C 恆溫下把過氧化氫酶提取液與過氧化氫 (H<sub>2</sub>O<sub>2</sub>) 混合，並每隔 15 s 用氣體針筒記錄收集到的氧氣體積 (示意數據)。</p>" +
          "<table><tr><th>時間 / s</th><th>0</th><th>15</th><th>30</th><th>45</th><th>60</th><th>75</th><th>90</th></tr>" +
          "<tr><td><strong>O<sub>2</sub> 體積 / cm<sup>3</sup></strong></td><td>0.0</td><td>12.0</td><td>24.0</td><td>31.5</td><td>35.0</td><td>36.0</td><td>36.0</td></tr></table>"
        ),
        stem: L(
          "(a) Calculate the initial rate of reaction during the first 30 s, giving units. [2] (b) Explain why the rate slows after 30 s and reaches zero by 75 s. [2]",
          "(a) 最初の 30 秒間の初速度を単位とともに計算せよ。[2] (b) 30 秒以降に速度が低下し、75 秒までにゼロになる理由を説明せよ。[2]",
          "(a) 計算首 30 s 內的初始反應速率，並寫出單位。[2] (b) 解釋為何速率在 30 s 後減慢，並在 75 s 時降至零。[2]"
        ),
        markscheme: [
          L("Working shown: 24.0 cm<sup>3</sup> ÷ 30 s", "計算式を示す：24.0 cm<sup>3</sup> ÷ 30 s", "列出算式：24.0 cm<sup>3</sup> ÷ 30 s"),
          L("Initial rate = 0.80 cm<sup>3</sup> s<sup>−1</sup> (or 48 cm<sup>3</sup> min<sup>−1</sup>) with correct units", "初速度 = 0.80 cm<sup>3</sup> s<sup>−1</sup> (または 48 cm<sup>3</sup> min<sup>−1</sup>)、正しい単位つき", "初始速率 = 0.80 cm<sup>3</sup> s<sup>−1</sup> (或 48 cm<sup>3</sup> min<sup>−1</sup>)，單位正確"),
          L("Between 30 s and 75 s, substrate (H<sub>2</sub>O<sub>2</sub>) concentration falls as it is consumed, so fewer collisions occur with active sites", "30〜75 秒では基質 (H<sub>2</sub>O<sub>2</sub>) が消費されて濃度が下がるため、活性部位との衝突頻度が減る", "在 30 s 至 75 s 期間，底物 (H<sub>2</sub>O<sub>2</sub>) 因被消耗而濃度下降，與活性部位的碰撞次數減少"),
          L("By 75 s, all H<sub>2</sub>O<sub>2</sub> has been used up, so no more oxygen is produced (rate = 0)", "75 秒までにすべての H<sub>2</sub>O<sub>2</sub> が消費され尽くしたため、酸素がそれ以上発生しない (速度 = 0)", "到 75 s 時所有 H<sub>2</sub>O<sub>2</sub> 均已耗盡，不再產生氧氣 (速率 = 0)")
        ],
        modelAnswer: L(
          "(a) Rate = (24.0 − 0.0) ÷ 30 = 0.80 cm<sup>3</sup> s<sup>−1</sup>. (b) As H<sub>2</sub>O<sub>2</sub> is broken down after 30 s, its concentration drops, reducing successful collisions between substrate molecules and active sites. By 75 s, all the H<sub>2</sub>O<sub>2</sub> substrate has been consumed, so the reaction stops.",
          "(a) 反応速度 = (24.0 − 0.0) ÷ 30 = 0.80 cm<sup>3</sup> s<sup>−1</sup>。(b) 30 秒以降に H<sub>2</sub>O<sub>2</sub> が分解されると基質濃度が低下し、基質と活性部位の衝突頻度が減少する。75 秒までに基質がすべて消費されたため反応が止まる。",
          "(a) 速率 = (24.0 − 0.0) ÷ 30 = 0.80 cm<sup>3</sup> s<sup>−1</sup>。(b) 在 30 s 後 H<sub>2</sub>O<sub>2</sub> 隨分解而濃度下降，底物分子與活性部位的成功碰撞減少。到 75 s 時所有 H<sub>2</sub>O<sub>2</sub> 已被耗盡，反應停止。"
        )
      },

      /* q08: SL MCQ (diff 2) */
      {
        id: "c1-1-q08", type: "mcq", ahl: false, difficulty: 2, ref: "C1.1.6", paper: "1A",
        stem: L(
          "Cellulose fibres in dead plant walls are huge and insoluble, yet fungal cellulase enzymes still break them down in damp soil. Why can catalysis occur when the substrate is immobile?",
          "枯れた植物細胞壁のセルロース繊維は巨大で不溶性だが、湿った土壌中で菌類のセルラーゼによって分解される。基質が動かなくても触媒作用が起こる理由は何か。",
          "枯死植物細胞壁中的纖維素纖維巨大且不溶於水，但真菌分泌的纖維素酶仍能在潮濕土壤中將其分解。當底物不能移動時，催化作用為何仍能發生？"
        ),
        options: [
          L("Cellulose fibres actively attract enzymes by electrical charges from across the soil.", "セルロース繊維が土壌の離れた場所から電荷で酵素を積極的に引き寄せるから。", "纖維素纖維從遠處以電荷主動吸引酶。"),
          L("Small, soluble enzyme molecules have kinetic energy and diffuse randomly in water to collide with the stationary substrate.", "小さく水溶性の酵素分子が運動エネルギーをもち、水中をランダムに拡散して静止した基質に衝突するから。", "細小而可溶的酶分子具有動能，在水中隨機擴散並碰撞靜止的底物。"),
          L("Cellulose dissolves completely at room temperature before the enzyme touches it.", "酵素が触れる前に室温でセルロースが完全に水に溶けるから。", "在酶接觸之前，纖維素在室溫下已經完全溶於水。"),
          L("Enzymes do not require collisions with substrates when acting outside a cell.", "細胞外で働くとき、酵素は基質との衝突を必要としないから。", "在細胞外作用時，酶不需要與底物碰撞。")
        ],
        answer: 1,
        explanation: L(
          "B is correct: in aqueous solution, smaller soluble enzymes move by random thermal motion and collide with large, stationary substrates such as cellulose. A and D contradict collision theory; C is wrong because cellulose is insoluble.",
          "B が正解です。水溶液中で、小さく可溶性の酵素が熱運動によって拡散し、動かない巨大な基質に衝突します。A と D は衝突理論に反し、C はセルロースが不溶性であるため誤りです。",
          "B 正確：在水溶液中，較細小且可溶的酶藉隨機熱運動擴散，並碰撞巨大而靜止的纖維素底物。A 和 D 違背碰撞理論；C 錯誤，因為纖維素不溶於水。"
        )
      },

      /* q09: SL SHORT Paper 1B DATA SVG GRAPH (diff 3) */
      {
        id: "c1-1-q09", type: "short", ahl: false, difficulty: 3, ref: "C1.1.8", paper: "1B",
        commandTerm: "Explain", marks: 5,
        data: L(TEMP_GRAPH_EN, TEMP_GRAPH_JA, TEMP_GRAPH_ZH),
        stem: L(
          "(a) Using the data, describe the effect of temperature on the initial rate of starch hydrolysis between 10 °C and 70 °C. [2] (b) Explain the shape of the curve below 40 °C and above 40 °C. [3]",
          "(a) データを用いて、10 °C から 70 °C におけるデンプン加水分解の初速度に対する温度の影響を述べよ。[2] (b) 40 °C 未満と 40 °C を超える範囲の曲線の形を説明せよ。[3]",
          "(a) 運用數據，描述溫度在 10 °C 至 70 °C 之間對澱粉水解初始速率的影響。[2] (b) 解釋曲線在 40 °C 以下及 40 °C 以上的形狀。[3]"
        ),
        markscheme: [
          L("Rate rises from 6 mg min<sup>−1</sup> at 10 °C to a peak (optimum) of 45 mg min<sup>−1</sup> at 40 °C", "速度は 10 °C の 6 mg min<sup>−1</sup> から上昇し、40 °C で最大 (最適) の 45 mg min<sup>−1</sup> に達する", "速率由 10 °C 時的 6 mg min<sup>−1</sup> 上升至 40 °C 時的最高點 (最適溫度) 45 mg min<sup>−1</sup>"),
          L("Above 40 °C, rate falls steeply from 45 mg min<sup>−1</sup> to 8 mg min<sup>−1</sup> at 60 °C and 0 mg min<sup>−1</sup> at 70 °C", "40 °C を超えると、速度は 45 mg min<sup>−1</sup> から 60 °C の 8 mg min<sup>−1</sup>、70 °C の 0 mg min<sup>−1</sup> へと急減する", "高於 40 °C 後，速率由 45 mg min<sup>−1</sup> 急劇下降至 60 °C 時的 8 mg min<sup>−1</sup>，並在 70 °C 降至 0 mg min<sup>−1</sup>"),
          L("Below 40 °C: higher temperature increases kinetic energy, increasing collision frequency and proportion of collisions with >= E<sub>a</sub>", "40 °C 未満：温度上昇により分子の運動エネルギーが増え、衝突頻度と E<sub>a</sub> 以上のエネルギーをもつ衝突割合が増える", "40 °C 以下：升溫增加分子動能，增加碰撞頻率及能量達到 E<sub>a</sub> 的碰撞比例"),
          L("Above 40 °C: excessive thermal vibration breaks weak hydrogen and ionic bonds holding the 3-D conformation", "40 °C 超：過剰な熱振動が、立体構造を保つ弱い水素結合やイオン結合を切る", "40 °C 以上：過度熱振動破壞維持三維構象的弱氫鍵和離子鍵"),
          L("Active site changes shape (denaturation) so starch can no longer bind by induced fit", "活性部位の形が変わり (変性)、デンプンが誘導適合で結合できなくなる", "活性部位形狀改變 (變性)，澱粉不能再透過誘導契合結合")
        ],
        modelAnswer: L(
          "(a) Between 10 °C and 40 °C, the initial rate rises from 6 mg min<sup>−1</sup> to an optimum peak of 45 mg min<sup>−1</sup> at 40 °C. Above 40 °C, it drops sharply to 8 mg min<sup>−1</sup> at 60 °C and reaches 0 mg min<sup>−1</sup> by 70 °C. (b) Below 40 °C, warming increases molecular kinetic energy, causing more frequent collisions and more collisions exceeding E<sub>a</sub>. Above 40 °C, intense molecular vibration breaks weak hydrogen and ionic bonds, denaturing the enzyme and distorting the active site so starch can no longer bind.",
          "(a) 10 °C から 40 °C にかけて初速度は 6 mg min<sup>−1</sup> から 40 °C の最適値 45 mg min<sup>−1</sup> まで上昇する。40 °C を超えると 60 °C で 8 mg min<sup>−1</sup> へ急減し、70 °C で 0 mg min<sup>−1</sup> になる。(b) 40 °C 未満では昇温により運動エネルギーが増し、衝突頻度と E<sub>a</sub> を超える衝突が増える。40 °C を超えると激しい分子振動で水素結合やイオン結合が切れ、酵素が変性して活性部位がゆがみ、デンプンが結合できなくなる。",
          "(a) 由 10 °C 至 40 °C，初始速率從 6 mg min<sup>−1</sup> 上升至 40 °C 的最高值 45 mg min<sup>−1</sup>。高於 40 °C 後，速率急劇下跌至 60 °C 的 8 mg min<sup>−1</sup>，並在 70 °C 跌至 0 mg min<sup>−1</sup>。(b) 在 40 °C 以下，升溫增加分子動能，令碰撞更頻密且超越 E<sub>a</sub> 的碰撞增加。高於 40 °C 後，劇烈的分子振動破壞弱氫鍵和離子鍵，使酶變性並令活性部位變形，澱粉因而不能結合。"
        )
      },

      /* q10: SL SHORT Paper 2 (diff 3) */
      {
        id: "c1-1-q10", type: "short", ahl: false, difficulty: 3, ref: "C1.1.10", paper: "2",
        commandTerm: "Compare and contrast", marks: 4,
        stem: L(
          "Compare and contrast the energy profile of an exothermic reaction with and without an enzyme catalyst.",
          "発熱反応について、酵素触媒がある場合とない場合のエネルギー変化図を比較対照せよ。",
          "比較及對比有酶催化與無酶催化的放熱反應之能量變化圖。"
        ),
        markscheme: [
          L("Similarity: both profiles start at the same reactant energy and end at the same product energy", "類似点：どちらも同じ反応物エネルギーから始まり、同じ生成物エネルギーで終わる", "相同點：兩者的反應物起始能量相同，生成物終點能量也相同"),
          L("Similarity: the overall energy change (ΔH) is identical (products lower in energy than reactants)", "類似点：全体のエネルギー変化 (ΔH) は同一である (生成物は反応物よりエネルギーが低い)", "相同點：整體能量變化 (ΔH) 完全相同 (生成物能量低於反應物)"),
          L("Difference: the enzyme-catalysed reaction has a lower transition-state peak / lower activation energy (E<sub>a</sub>)", "相違点：酵素反応では遷移状態の山が低く、活性化エネルギー (E<sub>a</sub>) が小さい", "相異點：有酶催化的反應過渡態峰頂較低／活化能 (E<sub>a</sub>) 較低"),
          L("Explanation link: the enzyme provides an alternative pathway by straining substrate bonds via induced fit", "説明の補足：酵素は誘導適合によって基質の結合にひずみを生じさせ、別経路を提供する", "解釋連繫：酶透過誘導契合拉緊底物鍵，提供能量較低的替代途徑")
        ],
        modelAnswer: L(
          "Both energy profiles begin at the same reactant energy level and finish at the same lower product energy level, so the net enthalpy change (ΔH) is identical with or without an enzyme. They differ in the height of the energy barrier: the enzyme-catalysed pathway has a lower transition-state peak and therefore a smaller activation energy (E<sub>a</sub>) because induced-fit binding strains substrate bonds.",
          "どちらの図も同じ反応物のエネルギー準位から始まり、同じより低い生成物の準位で終わるため、酵素の有無にかかわらず正味のエネルギー変化 (ΔH) は同じである。異なるのはエネルギー障壁の高さであり、酵素触媒経路では誘導適合によって基質の結合が弱まるため、遷移状態の山が低く活性化エネルギー (E<sub>a</sub>) が小さい。",
          "兩幅能量圖都從相同的反應物能量水平開始，並於相同較低的生成物能量水平結束，因此不論有沒有酶，淨焓變 (ΔH) 都完全相同。兩者的差異在於能障高度：由於誘導契合拉緊底物鍵，有酶催化途徑的過渡態峰頂較低，所以活化能 (E<sub>a</sub>) 較細。"
        )
      },

      /* q11: AHL MCQ (diff 1) */
      {
        id: "c1-1-q11", type: "mcq", ahl: true, difficulty: 1, ref: "C1.1.11, C1.1.13", paper: "1A",
        stem: L(
          "Which row correctly matches an intracellular cyclical pathway and an extracellular enzyme-catalysed process?",
          "細胞内の循環状経路と細胞外の酵素反応の正しい組み合わせはどれか。",
          "以下哪一項正確配對細胞內循環途徑與細胞外酶催化過程？"
        ),
        options: [
          L("Krebs cycle in the mitochondrial matrix | Chemical digestion in the human gut lumen", "ミトコンドリアマトリックスでのクレブス回路 ｜ ヒトの消化管内腔での化学的消化", "線粒體基質中的克雷布斯循環 ｜ 人類消化道腔內的化學消化"),
          L("Glycolysis in the cytoplasm | Krebs cycle in the mitochondrial matrix", "細胞質基質での解糖系 ｜ ミトコンドリアマトリックスでのクレブス回路", "細胞質中的糖酵解 ｜ 線粒體基質中的克雷布斯循環"),
          L("Saprotrophic digestion by fungi | Calvin cycle in the chloroplast stroma", "菌類による腐生消化 ｜ 葉緑体ストロマでのカルビン回路", "真菌的腐生消化 ｜ 葉綠體基質中的卡爾文循環"),
          L("Glycolysis in the cytoplasm | Saprotrophic digestion by fungi", "細胞質基質での解糖系 ｜ 菌類による腐生消化", "細胞質中的糖酵解 ｜ 真菌的腐生消化")
        ],
        answer: 0,
        explanation: L(
          "A is correct: the Krebs cycle is an intracellular cyclical pathway in the mitochondrial matrix, whereas gut digestion uses enzymes secreted extracellularly into the lumen. B lists two intracellular pathways; C reverses extracellular and intracellular; D lists glycolysis, which is linear rather than cyclical.",
          "A が正解です。クレブス回路はミトコンドリアマトリックス内の細胞内循環状経路であり、消化管での消化は内腔へ分泌された酵素による細胞外反応です。B は両方細胞内、C は細胞内外が逆、D の解糖系は循環状ではなく直線状経路です。",
          "A 正確：克雷布斯循環是在線粒體基質進行的細胞內循環途徑，而消化道消化則利用分泌至管腔的細胞外酶。B 兩項均為細胞內反應；C 把細胞外與細胞內顛倒；D 中的糖酵解是線性途徑而非循環途徑。"
        )
      },

      /* q12: AHL MCQ (diff 2) */
      {
        id: "c1-1-q12", type: "mcq", ahl: true, difficulty: 2, ref: "C1.1.12", paper: "1A",
        stem: L(
          "How does shivering help an endotherm maintain its core body temperature in a cold environment?",
          "寒冷環境で内温動物が深部体温を維持するうえで、ふるえ (shivering) はどのように役立つか。",
          "在寒冷環境中，寒顫 (shivering) 如何幫助內溫動物維持核心體溫？"
        ),
        options: [
          L("Muscle cells absorb heat energy directly from cold blood to power ATP synthesis.", "筋肉細胞が冷たい血液から直接熱エネルギーを吸収して ATP 合成を駆動するから。", "肌肉細胞直接從冷血液吸收熱能來驅動 ATP 合成。"),
          L("Rapid muscle contractions increase ATP hydrolysis and cellular respiration, releasing heat because energy transfer is imperfect.", "急速な筋収縮により ATP 加水分解と細胞呼吸が増え、エネルギー変換が不完全なため熱が放出されるから。", "快速的肌肉收縮增加 ATP 水解和細胞呼吸，由於能量轉換並不完全而釋出熱能。"),
          L("Shivering switches muscle metabolism exclusively to endothermic anabolic reactions that release heat.", "ふるえにより筋肉の代謝が発熱する吸熱的同化反応のみに切り替わるから。", "寒顫使肌肉代謝完全轉為放熱的吸熱合成反應。"),
          L("Heat released during ATP hydrolysis is converted back into chemical energy to warm the active sites.", "ATP 加水分解で放出された熱が再び化学エネルギーに変換されて活性部位を温めるから。", "ATP 水解時釋出的熱再轉回化學能來加熱活性部位。")
        ],
        answer: 1,
        explanation: L(
          "B is correct: energy transfers in cellular respiration and ATP hydrolysis are never 100% efficient, so rapid contractions during shivering generate substantial metabolic heat to warm the body. A and D wrongly suggest heat can drive cellular chemical work; C confuses endothermic/exothermic reactions.",
          "B が正解です。細胞呼吸や ATP 加水分解におけるエネルギー変換の効率は 100% ではないため、ふるえの急速な収縮が多量の代謝熱を生み体を温めます。A と D は熱エネルギーが化学的仕事に使われるとする誤り、C は同化反応と発熱の混同です。",
          "B 正確：細胞呼吸與 ATP 水解的能量轉換效率從不是 100%，因此寒顫時的快速收縮會產生大量代謝熱來溫暖身體。A 和 D 錯誤地以為熱能可驅動細胞化學反應；C 混淆了吸熱與合成反應。"
        )
      },

      /* q13: AHL MULTI (diff 2) */
      {
        id: "c1-1-q13", type: "multi", ahl: true, difficulty: 2, ref: "C1.1.16", paper: "1A",
        stem: L(
          "Which statements accurately describe feedback inhibition in the threonine-to-isoleucine metabolic pathway? Select all that apply.",
          "トレオニンからイソロイシンへの代謝経路におけるフィードバック阻害について正しい記述をすべて選べ。",
          "下列哪些陳述準確描述蘇氨酸轉化為異亮氨酸代謝途徑中的反饋抑制？(選出所有適用者)"
        ),
        options: [
          L("Excess isoleucine binds reversibly to an allosteric site rather than the active site.", "過剰なイソロイシンは活性部位ではなくアロステリック部位に可逆的に結合する。", "過量的異亮氨酸可逆地結合在別構部位而非活性部位。"),
          L("Isoleucine inhibits the first enzyme of the five-step pathway, preventing accumulation of intermediates.", "イソロイシンは5段階経路の最初の酵素を阻害し、中間体の蓄積を防ぐ。", "異亮氨酸抑制這五步途徑中的第一個酶，防止中間產物積聚。"),
          L("Once isoleucine binds, the enzyme is covalently modified and permanently inactivated.", "イソロイシンが一度結合すると、酵素は共有結合で修飾されて永久に失活する。", "一旦異亮氨酸結合，酶就會被共價修飾並永久失活。"),
          L("When cellular isoleucine concentration falls again, isoleucine dissociates and the pathway resumes.", "細胞内のイソロイシン濃度が再び下がると、イソロイシンが解離して経路が再開する。", "當細胞內異亮氨酸濃度再次下降時，它會脫離，途徑隨即恢復。")
        ],
        answer: [0, 1, 3],
        explanation: L(
          "A, B and D are all correct features of end-product feedback inhibition. C is false: isoleucine binding is reversible and non-covalent, unlike mechanism-based inhibition by penicillin.",
          "A・B・D はいずれも最終産物フィードバック阻害の正しい特徴です。C は誤りで、イソロイシンの結合はペニシリンのような不可逆的な共有結合ではなく可逆的です。",
          "A、B 和 D 都是終產物反饋抑制的正確特徵。C 錯誤：異亮氨酸的結合是可逆的非共價結合，與青黴素基於機制的不可逆抑制不同。"
        )
      },

      /* q14: AHL SHORT Paper 2 (diff 3) */
      {
        id: "c1-1-q14", type: "short", ahl: true, difficulty: 3, ref: "C1.1.15", paper: "2",
        commandTerm: "Explain", marks: 4,
        stem: L(
          "Statins are prescribed to reduce blood cholesterol levels. Explain how statins inhibit cholesterol synthesis, and predict the effect on reaction rate in vitro if a very high concentration of the normal substrate (HMG-CoA) is added.",
          "スタチンは血中コレステロール値を下げるために処方される。スタチンがコレステロール合成を阻害する仕組みを説明し、試験管内で通常の基質 (HMG-CoA) をきわめて高濃度に加えたときの反応速度への影響を予測せよ。",
          "醫生會處方他汀類藥物來降低血液膽固醇水平。解釋他汀類藥物如何抑制膽固醇合成，並預測在試管中加入極高濃度的正常底物 (HMG-CoA) 對反應速率的影響。"
        ),
        markscheme: [
          L("Statins act as competitive inhibitors of HMG-CoA reductase", "スタチンは HMG-CoA 還元酵素の競争的阻害剤として働く", "他汀類藥物作為 HMG-CoA 還原酶的競爭性抑制劑"),
          L("Statin molecules resemble the substrate and bind reversibly to the enzyme's active site, blocking HMG-CoA entry", "スタチン分子は基質と似た構造で酵素の活性部位に可逆的に結合し、HMG-CoA の結合を妨げる", "他汀類藥物分子結構與底物相似，可逆地結合於酶的活性部位，阻礙 HMG-CoA 進入"),
          L("Prediction: adding a very high concentration of HMG-CoA restores the reaction rate toward the uninhibited maximum", "予測：HMG-CoA をきわめて高濃度に加えると、反応速度は阻害なしの場合の最大速度へ回復する", "預測：加入極高濃度的 HMG-CoA 會使反應速率回升至接近無抑制時的最大速率"),
          L("Because substrate molecules greatly outnumber statin molecules in competing for active-site collisions", "基質分子の数がスタチン分子を大きく上回り、活性部位との衝突競争に勝つため", "因為底物分子數量遠超他汀類藥物分子，在競爭活性部位碰撞時佔絕對優勢")
        ],
        modelAnswer: L(
          "Statins are competitive inhibitors of HMG-CoA reductase in the cholesterol synthesis pathway. They bind reversibly to the active site, preventing the normal substrate from entering and slowing cholesterol production. If a very high concentration of HMG-CoA is added in vitro, substrate molecules outnumber statin molecules and outcompete them for the active site, restoring the maximum reaction rate.",
          "スタチンはコレステロール合成経路の HMG-CoA 還元酵素に対する競争的阻害剤である。活性部位に可逆的に結合して本来の基質の結合を妨げ、コレステロール産生を抑える。試験管内で HMG-CoA をきわめて高濃度にすると、基質分子がスタチン分子を数で上回り活性部位での競争に勝つため、最大反応速度が回復する。",
          "他汀類藥物是膽固醇合成途徑中 HMG-CoA 還原酶的競爭性抑制劑。它們可逆地結合在活性部位，阻礙正常底物進入並減慢膽固醇生成。若在試管中加入極高濃度的 HMG-CoA，底物分子數目會遠多於他汀類藥物分子並在活性部位競爭中勝出，從而恢復最大反應速率。"
        )
      },

      /* q15: AHL SHORT Paper 1B DATA SVG GRAPH (diff 3) */
      {
        id: "c1-1-q15", type: "short", ahl: true, difficulty: 3, ref: "C1.1.14–15", paper: "1B",
        commandTerm: "Deduce", marks: 5,
        data: L(INHIB_GRAPH_EN, INHIB_GRAPH_JA, INHIB_GRAPH_ZH),
        stem: L(
          "(a) Deduce which curve (Y or Z) shows competitive inhibition and which shows non-competitive inhibition, using evidence from the graph. [2] (b) Explain at the molecular level why curves Y and Z differ at high substrate concentrations. [3]",
          "(a) グラフの証拠を用いて、曲線 Y と曲線 Z のどちらが競争的阻害で、どちらが非競争的阻害であるかを推定せよ。[2] (b) 高い基質濃度において曲線 Y と曲線 Z が異なる理由を分子レベルで説明せよ。[3]",
          "(a) 根據圖表證據，推斷哪條曲線 (Y 或 Z) 顯示競爭性抑制，哪條顯示非競爭性抑制。[2] (b) 在分子層面解釋為何曲線 Y 和 Z 在高底物濃度下表現不同。[3]"
        ),
        markscheme: [
          L("Curve Y is competitive inhibition because its rate keeps rising toward Curve X's maximum (~93 vs ~98 μmol min<sup>−1</sup> at 150 mmol dm<sup>−3</sup>)", "曲線 Y は競争的阻害：150 mmol dm<sup>−3</sup> で速度が曲線 X の最大値に近づく (約 93 対 約 98 μmol min<sup>−1</sup>)", "曲線 Y 為競爭性抑制，因其在 150 mmol dm<sup>−3</sup> 時速率逼近曲線 X 的最大值 (約 93 對 98 μmol min<sup>−1</sup>)"),
          L("Curve Z is non-competitive inhibition because it plateaus at a much lower maximum rate (~49 μmol min<sup>−1</sup>, about half of X)", "曲線 Z は非競争的阻害：より低い最大速度 (約 49 μmol min<sup>−1</sup>、X の約半分) で頭打ちになる", "曲線 Z 為非競爭性抑制，因為它在低得多的最大速率 (約 49 μmol min<sup>−1</sup>，約為 X 的一半) 處達至平台期"),
          L("Inhibitor 1 (Y) binds reversibly to the active site, so high [S] outcompetes it for active-site collisions", "阻害剤 1 (Y) は活性部位に可逆的に結合するため、高 [S] では基質が競争に勝つ", "抑制劑 1 (Y) 可逆地結合在活性部位，因此高 [S] 時底物在碰撞競爭中勝出"),
          L("Inhibitor 2 (Z) binds to an allosteric site away from the active site", "阻害剤 2 (Z) は活性部位から離れたアロステリック部位に結合する", "抑制劑 2 (Z) 結合在遠離活性部位的別構部位"),
          L("This alters active-site conformation so inhibited enzyme molecules remain inactive regardless of how high [S] becomes", "これにより活性部位の立体構造が変わり、[S] をいくら高くしても阻害された酵素分子は働けないままになる", "這會改變活性部位構象，因此不論 [S] 多高，受抑制的酶分子仍無法催化反應")
        ],
        modelAnswer: L(
          "(a) Curve Y shows competitive inhibition because at 150 mmol dm<sup>−3</sup> [S] its rate climbs to 93 μmol min<sup>−1</sup>, converging on the uninhibited Curve X (~98 μmol min<sup>−1</sup>). Curve Z shows non-competitive inhibition because it plateaus at ~49 μmol min<sup>−1</sup> even at high [S]. (b) Inhibitor 1 competes with substrate at the active site, so excess substrate outcompetes it at high [S]. Inhibitor 2 binds an allosteric site, changing active-site shape so substrate cannot bind or react regardless of [S].",
          "(a) 曲線 Y は競争的阻害である。150 mmol dm<sup>−3</sup> で反応速度が 93 μmol min<sup>−1</sup> まで上昇し、阻害なしの曲線 X (約 98 μmol min<sup>−1</sup>) に近づくため。曲線 Z は非競争的阻害であり、高 [S] でも約 49 μmol min<sup>−1</sup> で頭打ちになる。(b) 阻害剤 1 は活性部位で基質と競合するため高 [S] では基質が打ち勝つ。阻害剤 2 はアロステリック部位に結合して活性部位の形を変えるため、[S] を上げてもその酵素分子は反応できない。",
          "(a) 曲線 Y 顯示競爭性抑制，因在 [S] = 150 mmol dm<sup>−3</sup> 時其速率升至 93 μmol min<sup>−1</sup>，趨近無抑制曲線 X (約 98 μmol min<sup>−1</sup>)。曲線 Z 顯示非競爭性抑制，即使在高 [S] 下仍在約 49 μmol min<sup>−1</sup> 達至平台期。(b) 抑制劑 1 在活性部位與底物競爭，故高 [S] 下過量底物可勝出；抑制劑 2 結合於別構部位，改變活性部位形狀，故無論 [S] 多高該些酶分子仍無法進行催化。"
        )
      },

      /* q16: AHL SHORT Paper 2 (diff 3) */
      {
        id: "c1-1-q16", type: "short", ahl: true, difficulty: 3, ref: "C1.1.17", paper: "2",
        commandTerm: "Explain", marks: 5,
        stem: L(
          "Explain how penicillin kills susceptible bacteria by mechanism-based inhibition, and how a mutation can make a bacterial strain resistant to penicillin.",
          "ペニシリンが機構に基づく阻害によって感受性細菌を殺す仕組みと、突然変異によって細菌株がペニシリン耐性を獲得する仕組みを説明せよ。",
          "解釋青黴素如何透過基於機制的抑制殺死敏感細菌，以及突變如何使細菌株對青黴素產生抗藥性。"
        ),
        markscheme: [
          L("Penicillin binds irreversibly to the active site of bacterial transpeptidase enzymes and chemically modifies it (covalent bond)", "ペニシリンは細菌のトランスペプチダーゼの活性部位に不可逆的に結合し、化学修飾 (共有結合) を起こす", "青黴素不可逆地結合於細菌轉肽酶的活性部位，並對其進行化學修飾 (形成共價鍵)"),
          L("Transpeptidases can no longer form peptide cross-links in the peptidoglycan cell wall", "トランスペプチダーゼがペプチドグリカン細胞壁の架橋をつくれなくなる", "轉肽酶無法再於肽聚糖細胞壁中形成肽交聯"),
          L("The weakened cell wall cannot resist water entering by osmosis, leading to osmotic lysis (bursting) of the bacterium", "弱くなった細胞壁は浸透による水の流入に耐えられず、細菌が浸透圧溶解 (破裂) を起こす", "變弱的細胞壁無法抵禦水分藉滲透作用進入，導致細菌發生滲透裂解 (爆裂)"),
          L("A mutation alters the amino acid sequence and 3-D active site of transpeptidase", "突然変異によってトランスペプチダーゼのアミノ酸配列と活性部位の立体構造が変化する", "突變改變了轉肽酶的氨基酸序列與活性部位的三維形狀"),
          L("Penicillin can no longer bind effectively, while the altered enzyme can still cross-link peptidoglycan (resistant bacteria survive and reproduce)", "ペニシリンがうまく結合できなくなる一方、変化した酵素は依然として細胞壁の架橋を行える (耐性菌が生き残り増殖する)", "青黴素不能再有效結合，而改變了的酶仍可繼續交聯肽聚糖 (抗藥性細菌存活並繁殖)")
        ],
        modelAnswer: L(
          "Penicillin enters the active site of bacterial transpeptidase and forms a permanent covalent bond that chemically alters and irreversibly inhibits the enzyme. Without active transpeptidase, peptidoglycan chains in the bacterial cell wall cannot be cross-linked, so the weakened wall bursts by osmotic lysis when water enters. A mutation in the transpeptidase gene can alter the active site so penicillin binds poorly while peptidoglycan cross-linking still proceeds, making the bacterium resistant.",
          "ペニシリンは細菌のトランスペプチダーゼの活性部位に入り、共有結合をつくって酵素を化学修飾し、不可逆的に阻害する。トランスペプチダーゼが働けないと細胞壁のペプチドグリカン鎖を架橋できず、水が浸透流入した際に弱まった細胞壁が耐えられず浸透圧溶解で破裂する。トランスペプチダーゼ遺伝子の突然変異により活性部位の形が変わると、ペニシリンは結合しにくくなる一方で細胞壁の架橋は続けられるため、細菌は耐性を獲得する。",
          "青黴素進入細菌轉肽酶的活性部位並形成永久共價鍵，對酶進行化學修飾而使其不可逆失活。沒有活躍的轉肽酶，細菌細胞壁中的肽聚糖鏈便無法交聯，變弱的細胞壁在水分滲入時會發生滲透裂解而爆破。轉肽酶基因突變可改變活性部位的形狀，令青黴素難以結合，但肽聚糖交聯仍可進行，使細菌獲得抗藥性。"
        )
      }
    ]
  });
})();
