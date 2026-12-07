/* How a lithium-ion battery works. Materials Explorer film, by NanPan. */
MXV.define("lithium-ion-battery", k => { const { PLATE, PAPER, PT, LT, CO, CHAP, flash, dots, cubes, IN, xml, P, INK, PAPER_C, ORG, BLUE, INKP, COND, MONO } = k;
  const NO = "EL-18", GRAPH = "#3d4247", OXIDE = "#c4c8cc", CU = "#c98a5a";

  /* a lithium ion: blue ring with a plus, drawn around 0,0 */
  const ionShape = (r = 6) => `<circle r="${r}" fill="${PAPER_C}" stroke="${BLUE}" stroke-width="1.6"/><path d="M${-r / 2} 0H${r / 2}M0 ${-r / 2}V${r / 2}" stroke="${BLUE}" stroke-width="1.4"/>`;
  const ionAt = (x, y, t, r = 6) => `<g ${IN(t, "grow", 'data-d=".3"')}><g transform="translate(${x} ${y})">${ionShape(r)}</g></g>`;
  const ions = (path, n, per, extra, shift = 0) => Array.from({ length: n }, (_, i) => `<g data-move="${path}" data-period="${per}" data-off="${((i / n + shift) % 1).toFixed(3)}" ${extra}>${ionShape()}</g>`).join("");

  /* FIG. 1: the rolled sandwich (top view) and a magnified section of one layer set */
  const spiral = (r0, pitch, turns, cx, cy) => { let d = ""; for (let a = 0; a <= turns * 2 * Math.PI; a += .12) { const r = r0 + pitch * a / (2 * Math.PI); d += (d ? "L" : "M") + (cx + r * Math.cos(a)).toFixed(1) + " " + (cy + r * Math.sin(a)).toFixed(1); } return d; };
  let oxide1 = ""; for (let j = 0; j < 9; j++) for (let x = 288 + (j % 2) * 9; x <= 362; x += 18) oxide1 += `<circle cx="${x}" cy="${108 + j * 17}" r="7" fill="#9aa0a6" stroke="${INKP}" stroke-width=".8"/>`;
  let graph1 = ""; for (let y = 103; y < 250; y += 10) graph1 += `<rect x="410" y="${y}" width="90" height="5" fill="${GRAPH}"/>`;

  /* FIG. 2: the cell in a circuit, charging then discharging */
  let oxide2 = ""; for (let j = 0; j < 6; j++) for (let x = 212 + (j % 2) * 11; x <= 280; x += 22) oxide2 += `<circle cx="${x}" cy="${132 + j * 19}" r="8.5" fill="#9aa0a6" stroke="${INKP}" stroke-width=".8"/>`;
  let graph2 = ""; for (let i = 0; i < 7; i++) { const y = 124 + i * 20; graph2 += `<rect x="345" y="${y}" width="96" height="${Math.min(8, 250 - y)}" fill="${GRAPH}"/>`; }
  const rows = [138, 178, 218];
  const ipath = rows.map((y, i) => `<path id="lic${i}" d="M240 ${y}H425" fill="none"/><path id="lid${i}" d="M425 ${y}H240" fill="none"/>`).join("");
  const ionsC = rows.map((_, i) => ions(`#lic${i}`, 3, 2.4, 'data-in=".8" data-out="4.7"', i * .13)).join("");
  const ionsD = rows.map((_, i) => ions(`#lid${i}`, 3, 2.4, 'data-in="5.4"', i * .13)).join("");

  /* FIG. 3: graphite shelves with ions parked between them */
  let shelves = ""; for (let i = 0; i < 4; i++) shelves += `<rect x="380" y="${102 + i * 22}" width="180" height="9" fill="${GRAPH}"/>`;
  const parked = [[410, 122], [470, 122], [530, 122], [440, 144], [500, 144], [410, 166], [470, 166], [530, 166]].map(([x, y], i) => ionAt(x, y - 4.5, (2.2 + i * .08).toFixed(2), 5.5)).join("");
  const tick = (x, yr, label, t) => `<g ${IN(t, "up")}><path d="M${x} 272V284" stroke="${INKP}" stroke-width="1.5"/><text x="${x}" y="266" text-anchor="middle" fill="${ORG}" ${MONO} font-size="14" font-weight="700">${yr}</text><text x="${x}" y="300" text-anchor="middle" fill="${INKP}" ${MONO} font-size="10.5">${xml(label)}</text></g>`;

  /* FIG. 4: two multi-storey car parks and a ticket barrier */
  const park = x => `<path d="M${x} 262V116H${x + 140}M${x} 116" fill="none" stroke="${INKP}" stroke-width="2"/>` +
    [140, 172, 204, 236].map(y => `<path d="M${x} ${y}H${x + 140}" stroke="${INKP}" stroke-width="3"/>`).join("") +
    `<path d="M${x + 140} 116V262" stroke="${INKP}" stroke-width="1" stroke-dasharray="3 3"/>`;
  const car = `<rect x="-9" y="-9" width="18" height="7" fill="${BLUE}"/><circle cx="-5" cy="-1.5" r="1.8" fill="${INKP}"/><circle cx="5" cy="-1.5" r="1.8" fill="${INKP}"/>`;
  const floors = [140, 172, 204, 236];
  const carPaths = floors.map((y, i) => `<path id="lcp${i}" d="M${150 + (i % 2) * 24} ${y}H222V262H418V${y}H${490 + (i % 2) * 24}" fill="none"/><path id="lcq${i}" d="M${490 + (i % 2) * 24} ${y}H418V262H222V${y}H${150 + (i % 2) * 24}" fill="none"/>`).join("");
  const cars1 = floors.map((_, i) => `<g data-move="#lcp${i}" data-period="2" data-from="${(.7 + i * .35).toFixed(2)}" data-once data-in=".2" data-out="3.9">${car}</g>`).join("");
  const cars2 = floors.map((_, i) => `<g data-move="#lcq${i}" data-period="2" data-from="${(4.4 + i * .3).toFixed(2)}" data-once data-in="3.9" data-d=".2">${car}</g>`).join("");

  return { title: "How a lithium-ion battery works", poster: 4, scenes: [
  { d: 6.5, cap: "A lithium-ion cell stores energy chemically and releases it as electricity. It can be recharged hundreds to thousands of times.", svg: PLATE(P + "lithium-ion-battery-1.jpg", "1 1.07 -12 6",
    CO(1, 350, 118, 300, 92, 280, "Nickel-plated steel can", 1.4) + CO(2, 400, 274, 370, 182, 350, "18650 cell", 2.8)) + LT("Lithium-ion battery", "EL-18 · graphite · metal oxide · Al + Cu foils", .5, "5.6") },

  { d: 1.8, cap: "Inside the cell.", svg: CHAP("01", "Inside the cell") },

  { d: 5.5, cap: "Phones use a flat pouch cell instead: the same layers, sealed in a light aluminium-plastic pouch that fits a thin phone.", svg: PLATE(P + "lithium-ion-battery-2.jpg", "1.06 1 10 -4",
    CO(1, 240, 250, 300, 318, 330, "Flat Li-ion pouch cell", 1) + CO(2, 440, 180, 480, 60, 500, "Logic board", 2.4)) },

  { d: 9.5, cap: "Inside is a rolled sandwich: metal oxide on aluminium foil, graphite on copper foil, and a separator soaked in liquid electrolyte.", svg: PAPER("FIG. 1 · SECTION A–A", NO) +
    `<circle cx="120" cy="178" r="76" fill="none" stroke="url(#hMetal)" stroke-width="6"/><circle cx="120" cy="178" r="79" fill="none" stroke="${INKP}" stroke-width="1.5"/><circle cx="120" cy="178" r="73" fill="none" stroke="${INKP}" stroke-width="1"/>
    <path d="${spiral(8, 9, 7, 120, 178)}" fill="none" stroke="${INKP}" stroke-width="2" ${IN(.2, "draw", 'data-d="1.6"')}/>
    <path d="${spiral(12.5, 9, 6.6, 120, 178)}" fill="none" stroke="#7d848b" stroke-width="2" ${IN(.5, "draw", 'data-d="1.6"')}/>
    <text x="120" y="90" text-anchor="middle" fill="${INKP}" ${MONO} font-size="11">TOP VIEW OF THE ROLL</text>
    <g ${IN(1.6, "fade", 'data-d=".4"')}><rect x="182" y="168" width="18" height="18" fill="none" stroke="${BLUE}" stroke-width="1.5"/><path d="M200 168L262 100M200 186L262 250" stroke="${BLUE}" stroke-width="1" stroke-dasharray="4 3"/></g>
    <g ${IN(1.9, "wipe", 'data-d="1.4"')}>
      <rect x="262" y="100" width="18" height="150" fill="${PAPER_C}"/><rect x="262" y="100" width="18" height="150" fill="url(#hMetal)" stroke="${INKP}" stroke-width="1"/>
      <rect x="280" y="100" width="90" height="150" fill="${OXIDE}"/>${oxide1}
      <rect x="370" y="100" width="40" height="150" fill="${PAPER_C}"/><rect x="370" y="100" width="40" height="150" fill="url(#hPlast)" opacity=".7"/>
      <rect x="410" y="100" width="90" height="150" fill="#aeb3b8"/>${graph1}
      <rect x="500" y="100" width="18" height="150" fill="${CU}"/><rect x="500" y="100" width="18" height="150" fill="url(#hMetal)" stroke="${INKP}" stroke-width="1"/>
      <rect x="280" y="100" width="220" height="150" fill="none" stroke="${INKP}" stroke-width="1"/><path d="M370 100V250M410 100V250" stroke="${INKP}" stroke-width="1"/>
      <rect x="262" y="100" width="256" height="150" fill="none" stroke="${BLUE}" stroke-width="1.5"/></g>
    <rect x="280" y="100" width="220" height="150" fill="${BLUE}" opacity=".16" ${IN(6.3, "fade", 'data-d=".6"')}/>
    <path id="lisec" d="M262 92H518" fill="none"/><path d="M0 0V168" stroke="${BLUE}" stroke-width="1.5" stroke-dasharray="6 4" data-move="#lisec" data-period="1.4" data-from="1.9" data-once data-in="1.9" data-out="3.3"/>
    <g ${MONO} font-size="15" font-weight="700" fill="${INKP}" text-anchor="middle" ${IN(3.4)}><text x="271" y="95">+</text><text x="509" y="95">−</text></g>
    <g ${IN(5.8, "fade")} ${MONO} font-size="10" fill="${BLUE}" text-anchor="middle"><path d="M262 256V262M280 256V262M262 259H280M500 256V262M518 256V262M500 259H518" stroke="${BLUE}" stroke-width="1"/><text x="271" y="272">10–25 µm</text><text x="509" y="272">6–20 µm</text></g>` +
    CO(1, 271, 200, 240, 292, 220, "Aluminium foil", 3, "5.4", true) + CO(2, 325, 140, 310, 60, 290, "Metal oxide cathode (+)", 3.7, "6.2", true) +
    CO(3, 390, 140, 420, 60, 440, "Porous separator", 4.4, "7", true) + CO(4, 455, 215, 460, 292, 480, "Graphite anode (−)", 5.6, "", true) +
    CO(5, 390, 228, 360, 292, 340, "Liquid electrolyte", 6.4, "", true) + CO(6, 509, 140, 490, 60, 470, "Copper foil", 7.1, "", true) },

  { d: 10, cap: "Charging pushes lithium ions into the graphite. In use they flow back, while electrons take the outside wire through your phone.", svg: PAPER("FIG. 2 · CHARGING AND DISCHARGING", NO) +
    `<path d="M192 120V76H448V120" fill="none" stroke="${INKP}" stroke-width="2.5"/>${ipath}
    <path id="lwc" d="M192 120V76H448V120" fill="none"/><path id="lwd" d="M448 120V76H192V120" fill="none"/>
    <rect x="185" y="120" width="14" height="130" fill="${PAPER_C}"/><rect x="185" y="120" width="14" height="130" fill="url(#hMetal)" stroke="${INKP}" stroke-width="1"/>
    <rect x="199" y="120" width="96" height="130" fill="${OXIDE}"/>${oxide2}
    <rect x="295" y="120" width="50" height="130" fill="${PAPER_C}"/><rect x="295" y="120" width="50" height="130" fill="url(#hPlast)" opacity=".5"/>
    <rect x="345" y="120" width="96" height="130" fill="${PAPER_C}"/>${graph2}
    <rect x="199" y="120" width="242" height="130" fill="${BLUE}" opacity=".12"/>
    <rect x="441" y="120" width="14" height="130" fill="${CU}"/><rect x="441" y="120" width="14" height="130" fill="url(#hMetal)" stroke="${INKP}" stroke-width="1"/>
    <rect x="185" y="120" width="270" height="130" fill="none" stroke="${INKP}" stroke-width="1.5"/><path d="M295 120V250M345 120V250" stroke="${INKP}" stroke-width="1"/>
    <g ${MONO} font-size="10" fill="${INKP}" text-anchor="middle"><text x="247" y="114">CATHODE</text><text x="320" y="114">SEPARATOR</text><text x="393" y="114">ANODE</text></g>
    <g ${MONO} font-size="12" fill="${INKP}"><text x="178" y="190" text-anchor="end">+ Al</text><text x="462" y="190">Cu −</text></g>` +
    dots("#lwc", 6, 2.4, ORG, 4.5, 'data-in=".8" data-out="4.7"').replace("<circle ", '<circle data-sfx="hum" data-sfx-d="3.9" ') + dots("#lwd", 6, 2.4, ORG, 4.5, 'data-in="5.4"') + ionsC + ionsD +
    /* phase 1: charger */
    `<g ${IN(.3, "fade", 'data-out="4.7"')}><path d="M310 64V54M330 64V54" stroke="${INKP}" stroke-width="3"/><rect x="298" y="64" width="44" height="26" fill="${PAPER_C}" stroke="${INKP}" stroke-width="2"/><rect x="298" y="64" width="44" height="26" fill="url(#hPlast)" opacity=".5"/>
      <text x="320" y="46" text-anchor="middle" fill="${INKP}" ${MONO} font-size="10">CHARGER</text>
      <path d="M244 71L250 76L244 81M394 71L400 76L394 81" fill="none" stroke="${ORG}" stroke-width="2"/>
      <path d="M248 272H392M384 266L392 272L384 278" fill="none" stroke="${BLUE}" stroke-width="2"/><text x="400" y="276" fill="${BLUE}" ${MONO} font-size="11">Li⁺</text></g>
    <g ${IN(.3, "up", 'data-out="4.7"')}><text x="48" y="44" fill="${ORG}" ${MONO} font-size="13">1</text>${PT(66, 44, "Charging", 'font-size="20" font-weight="700"')}<text x="66" y="62" fill="${INKP}" ${MONO} font-size="11">ions packed into the graphite</text></g>` +
    /* phase 2: phone */
    `<g ${IN(5, "fade")}><rect x="306" y="54" width="28" height="46" fill="${PAPER_C}" stroke="${INKP}" stroke-width="2"/><rect x="310" y="59" width="20" height="34" fill="none" stroke="${INKP}" stroke-width="1"/>
      <text x="320" y="46" text-anchor="middle" fill="${INKP}" ${MONO} font-size="10">PHONE</text>
      <path d="M252 71L246 76L252 81M402 71L396 76L402 81" fill="none" stroke="${ORG}" stroke-width="2"/>
      <path d="M392 272H248M256 266L248 272L256 278" fill="none" stroke="${BLUE}" stroke-width="2"/><text x="240" y="276" text-anchor="end" fill="${BLUE}" ${MONO} font-size="11">Li⁺</text></g>
    <rect x="310" y="59" width="20" height="34" fill="${ORG}" opacity=".85" ${IN(5.8, "fade", 'data-d=".4"')}/>` + flash(320, 76, 5.8, 22) +
    `<g ${IN(5, "up")}><text x="48" y="44" fill="${ORG}" ${MONO} font-size="13">2</text>${PT(66, 44, "In use (discharging)", 'font-size="20" font-weight="700"')}<text x="66" y="62" fill="${INKP}" ${MONO} font-size="11">ions flow back to the metal oxide</text></g>` +
    `<g ${IN(2.2)} ${MONO} font-size="11" fill="${INKP}"><circle cx="54" cy="294" r="4.5" fill="${ORG}"/><text x="66" y="298">electron: can't cross the electrolyte, so it goes round the wire</text>
      <g transform="translate(54 313)">${ionShape(5.5)}</g><text x="66" y="317">lithium ion: travels through the electrolyte and separator</text></g>` },

  { d: 7, cap: "No lithium metal inside, only lithium ions. Swapping the metal for carbon is what made these batteries safe enough to sell.", svg: PAPER("FIG. 3 · IONS, NOT METAL", NO) +
    PT(48, 56, "Is there lithium metal inside?", `font-size="22" font-weight="700" ${IN(.3, "up")}`) +
    `<g ${IN(.6, "fade")}><path d="M104 112L152 98L200 110L210 148L176 172L122 166L96 142Z" fill="${PAPER_C}"/><path d="M104 112L152 98L200 110L210 148L176 172L122 166L96 142Z" fill="url(#hMetal)" stroke="${INKP}" stroke-width="1.5"/></g>` +
    PT(152, 206, "A lump of lithium metal", `text-anchor="middle" font-size="17" ${IN(.8)}`) +
    `<g ${IN(1.4, "grow", 'data-d=".3"')}><path d="M112 92L196 178M196 92L112 178" stroke="${ORG}" stroke-width="6"/></g>` +
    `<g ${IN(1.8, "fade")}>${shelves}</g>${parked}` +
    PT(470, 206, "Lithium ions, held in graphite", `text-anchor="middle" font-size="17" font-weight="700" ${IN(2.7)}`) +
    `<g ${IN(3.4)} ${MONO} font-size="11" fill="${INKP}"><text x="48" y="229">Non-rechargeable 'lithium' coin and AA batteries do contain lithium metal.</text><text x="48" y="243">They are a different type.</text></g>
    <path d="M60 278H580" stroke="${INKP}" stroke-width="1" ${IN(4, "draw", 'data-d=".6"')}/>` +
    tick(140, "1985", "Yoshino: carbon, not Li metal", 4.3) + tick(330, "1991", "Sony sells the first", 4.8) + tick(520, "2019", "Nobel Prize in Chemistry", 5.3) },

  { d: 7.5, cap: "Two car parks: charging parks lithium 'cars' in the graphite one. In use they drive back; electron passengers take the long road.", svg: PAPER("FIG. 4 · CAR-PARK ANALOGY", NO) +
    `<path d="M40 262H600" stroke="${INKP}" stroke-width="1.5"/>${park(70)}${park(430).replace(`M430 262V116H570`, `M570 262V116H430`).replace(`M570 116V262`, `M430 116V262`)}
    <rect x="316" y="226" width="8" height="36" fill="${INKP}"/><path d="M320 230L356 200" stroke="${ORG}" stroke-width="4"/>
    ${carPaths}<path id="lroad" d="M500 116V84H140V116" fill="none"/><path d="M500 116V84H140V116" fill="none" stroke="${INKP}" stroke-width="1.5" stroke-dasharray="5 4" ${IN(4.2, "draw", 'data-d=".6"')}/>` +
    cars1 + cars2 + dots("#lroad", 6, 2.6, ORG, 4, 'data-in="4.8"') +
    `<g ${IN(4.2, "fade")}><rect x="306" y="62" width="28" height="44" fill="${PAPER_C}" stroke="${INKP}" stroke-width="2"/><rect x="310" y="67" width="20" height="32" fill="none" stroke="${INKP}" stroke-width="1"/></g>
    <rect x="310" y="67" width="20" height="32" fill="${ORG}" opacity=".85" ${IN(5, "fade", 'data-d=".4"')}/>
    <text x="350" y="72" fill="${INKP}" ${MONO} font-size="11" ${IN(4.6)}>passengers = electrons</text>
    <text x="320" y="160" text-anchor="middle" fill="${INKP}" ${MONO} font-size="11" ${IN(1)}>cars = lithium ions</text>` +
    PT(140, 290, "Metal-oxide car park", `text-anchor="middle" font-size="16" ${IN(.4)}`) + PT(320, 290, "Ticket barrier = separator", `text-anchor="middle" font-size="16" ${IN(.6)}`) + PT(500, 290, "Graphite car park", `text-anchor="middle" font-size="16" ${IN(.4)}`) +
    `<g ${IN(.3, "up", 'data-out="3.9"')}><text x="48" y="44" fill="${ORG}" ${MONO} font-size="13">1</text>${PT(66, 44, "Charging: the cars drive into the graphite car park", 'font-size="18"')}</g>
    <g ${IN(4.2, "up")}><text x="48" y="44" fill="${ORG}" ${MONO} font-size="13">2</text>${PT(66, 44, "In use: the cars drive back; passengers take the long road", 'font-size="18"')}</g>` }
  ] }; });
