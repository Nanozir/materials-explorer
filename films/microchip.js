/* How a microchip is made. Materials Explorer film, by NanPan. */
MXV.define("microchip", k => { const { PLATE, PAPER, PT, LT, CO, CHAP, flash, dots, cubes, IN, xml, P, INK, PAPER_C, ORG, BLUE, INKP, COND, MONO } = k;
  /* FIG. 2 lattice: 6 x 4 silicon atoms, one phosphorus, one boron */
  const AX = c => 70 + c * 60, AY = r => 130 + r * 50;
  let lattice = "";
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
    if (c < 5) lattice += `<path d="M${AX(c) + 14} ${AY(r)}H${AX(c + 1) - 14}" stroke="${INKP}" stroke-width="1.5"/>`;
    if (r < 3) lattice += `<path d="M${AX(c)} ${AY(r) + 14}V${AY(r + 1) - 14}" stroke="${INKP}" stroke-width="1.5"/>`;
  }
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++)
    lattice += `<circle cx="${AX(c)}" cy="${AY(r)}" r="14" fill="${PAPER_C}" stroke="${INKP}" stroke-width="1.5"/><text x="${AX(c)}" y="${AY(r) + 4}" text-anchor="middle" fill="${INKP}" ${MONO} font-size="11">Si</text>`;
  const atom = (c, r, s, t) => `<g ${IN(t, "grow", 'data-d=".35"')}><circle cx="${AX(c)}" cy="${AY(r)}" r="15" fill="${INKP}"/><text x="${AX(c)}" y="${AY(r) + 5}" text-anchor="middle" fill="#fff" ${MONO} font-size="13" font-weight="700">${s}</text></g>`;

  /* FIG. 4 analogy: switches, copper floors, glass between, black box around */
  let sw = "", floors = "", vias = "";
  for (let i = 0; i < 13; i++) { const x = 104 + i * 36;
    sw += `<rect x="${x}" y="238" width="16" height="12" fill="${i % 3 ? INKP : ORG}" ${IN((.4 + i * .06).toFixed(2), "grow", `data-d=".2"${i % 2 ? ` data-blink="${(.9 + (i % 4) * .3).toFixed(1)}"` : ""}`)}/>`; }
  [222, 200, 178, 156].forEach((y, f) => { const t = (1.8 + f * .45).toFixed(2);
    floors += `<rect x="92" y="${y - 9}" width="456" height="9" fill="url(#hGlass)" ${IN(t)}/>`;
    const gaps = [[150 + f * 22, 166 + f * 22], [300 - f * 18, 314 - f * 18], [430 + f * 12, 444 + f * 12]];
    let d = "", x0 = 100; gaps.forEach(([a, b]) => { d += `M${x0} ${y}H${a}`; x0 = b; }); d += `M${x0} ${y}H540`;
    floors += `<path d="${d}" stroke="${ORG}" stroke-width="3.5" fill="none" ${IN(t, "draw", 'data-d=".6"')}/>`;
    [0, 1, 2, 3].forEach(j => { const x = 128 + ((j * 3 + f * 2) % 12) * 36; vias += `<path d="M${x} ${y}V${y + 22 > 238 ? 238 : y + 22}" stroke="${ORG}" stroke-width="2" ${IN(t)}/>`; });
  });

  return { title: "How a microchip is made", poster: 4, scenes: [
 { d: 6.5, cap: "A microchip starts as ultra-pure silicon. Each square on this wafer becomes one chip.", svg: PLATE(P + "microchip-1.jpg", "1 1.1 -30 10",
   CO(1, 290, 212, 350, 120, 400, "One square = one chip (a die)", 1.6) + CO(2, 150, 105, 110, 50, 130, "Ultra-pure silicon wafer", 3.2)) + LT("Microchip", "EL-16 · silicon · copper · epoxy", .5, "5.8") },
 { d: 1.8, cap: "Inside the black box.", svg: CHAP("01", "Inside the black box") },
 { d: 9, cap: "Cut the black package in half: epoxy plastic surrounds a tiny silicon die, wired to a copper-alloy lead frame.", svg: PAPER("FIG. 1 · SECTION A–A", "EL-16") +
   `<path d="M150 120H490V210H150Z" fill="none" stroke="${INKP}" stroke-width="1.5" ${IN(.3, "draw", 'data-d="1"')}/>
   <path d="M215 182H138L122 228H92V238H129L145 192H215ZM425 182H502L518 228H548V238H511L495 192H425Z" fill="none" stroke="${INKP}" stroke-width="1.5" ${IN(.3, "draw", 'data-d="1"')}/>
   <g ${IN(1.3, "wipe", 'data-d="1.6"')}>
     <rect x="150" y="120" width="340" height="90" fill="${PAPER_C}"/><rect x="150" y="120" width="340" height="90" fill="url(#hPlast)" stroke="${INKP}" stroke-width="1.5"/>
     <path d="M215 182H138L122 228H92V238H129L145 192H215ZM425 182H502L518 228H548V238H511L495 192H425ZM250 182H390V192H250Z" fill="${PAPER_C}"/>
     <path d="M215 182H138L122 228H92V238H129L145 192H215ZM425 182H502L518 228H548V238H511L495 192H425ZM250 182H390V192H250Z" fill="url(#hMetal)" stroke="${INKP}" stroke-width="1.5"/>
     <rect x="262" y="160" width="116" height="22" fill="#d5d8dc" stroke="${INKP}" stroke-width="1.5"/><rect x="262" y="160" width="116" height="4" fill="${ORG}"/><rect x="262" y="180" width="116" height="2" fill="${INKP}"/>
     <path d="M270 161C258 128 222 132 205 182M370 161C382 128 418 132 435 182" fill="none" stroke="${PAPER_C}" stroke-width="5"/>
     <path d="M270 161C258 128 222 132 205 182M370 161C382 128 418 132 435 182" fill="none" stroke="${INKP}" stroke-width="1.6"/></g>
   <path id="mcsec" d="M140 100H500" fill="none"/><path d="M0 0V150" stroke="${BLUE}" stroke-width="1.5" stroke-dasharray="6 4" data-move="#mcsec" data-period="1.6" data-from="1.3" data-once data-in="1.3" data-out="3"/>
   <g ${IN(3, "fade")}><path d="M262 108H378M262 102V114M378 102V114" stroke="${BLUE}" stroke-width="1"/><text x="320" y="100" text-anchor="middle" fill="${BLUE}" ${MONO} font-size="11">die: often no bigger than a fingernail</text></g>` +
   CO(1, 176, 150, 200, 62, 220, "Epoxy package (with silica)", 3.4, "6.8", true) + CO(2, 320, 171, 360, 262, 380, "Silicon die: the real chip", 4.4, "", true) +
   CO(3, 401, 140, 470, 100, 490, "Bond wire", 5.4, "", true) + CO(4, 108, 233, 130, 290, 150, "Copper-alloy lead frame", 7, "", true) },
 { d: 8.5, cap: "The silicon is purified to about eleven nines. Then tiny traces of phosphorus or boron are added on purpose.", svg: PAPER("FIG. 2 · DOPED SILICON", "EL-16") +
   PT(48, 60, "Ultra-pure silicon: about 99.999999999%", `font-size="21" font-weight="700" ${IN(.3, "up")}`) +
   `<text x="48" y="82" fill="${INKP}" ${MONO} font-size="11" ${IN(.8)}>'eleven nines' · roughly 1 foreign atom per 100 billion silicon atoms</text>
   <g ${IN(.2, "fade", 'data-d=".8"')}>${lattice}</g>` +
   atom(1, 1, "P", 2.4) + flash(AX(1), AY(1), 2.4, 22) +
   `<path id="mcorb" d="M${AX(1) + 23} ${AY(1)}A23 23 0 1 1 ${AX(1) - 23} ${AY(1)}A23 23 0 1 1 ${AX(1) + 23} ${AY(1)}" fill="none"/>` + dots("#mcorb", 1, 1.6, ORG, 4.5, 'data-in="2.8"') +
   atom(4, 2, "B", 4.4) + flash(AX(4), AY(4), 4.4, 22) +
   `<circle cx="${AX(4) + 30}" cy="${AY(2)}" r="6" fill="${PAPER_C}" stroke="${ORG}" stroke-width="2" stroke-dasharray="3 2" ${IN(4.8, "grow", 'data-blink="1.2"')}/>` +
   `<g ${IN(2.9, "up")}>${PT(430, 146, "Phosphorus (P)", 'font-size="18" font-weight="700"')}<text x="430" y="164" fill="${INKP}" ${MONO} font-size="11">brings a spare electron</text>${PT(430, 188, "→ n-type", `font-size="18" fill="${ORG}"`)}</g>` +
   `<g ${IN(4.9, "up")}>${PT(430, 230, "Boron (B)", 'font-size="18" font-weight="700"')}<text x="430" y="248" fill="${INKP}" ${MONO} font-size="11">leaves a 'hole'</text>${PT(430, 272, "→ p-type", `font-size="18"`)}</g>` },
 { d: 7.5, cap: "Where n-type and p-type regions meet, current can be switched. A voltage on the gate turns this transistor on.", svg: PAPER("FIG. 3 · ONE TRANSISTOR", "EL-16") +
   PT(320, 72, "1 transistor = 1 tiny switch", `text-anchor="middle" font-size="22" font-weight="700" ${IN(.3, "up")}`) +
   `<rect x="70" y="170" width="260" height="92" fill="${BLUE}" fill-opacity=".12" stroke="${INKP}" stroke-width="1.5"/>
   <rect x="84" y="170" width="80" height="36" fill="${ORG}" fill-opacity=".28" stroke="${INKP}" stroke-width="1.5"/><rect x="236" y="170" width="80" height="36" fill="${ORG}" fill-opacity=".28" stroke="${INKP}" stroke-width="1.5"/>
   <g ${MONO} font-size="12" fill="${INKP}" text-anchor="middle"><text x="124" y="192">n-type</text><text x="276" y="192">n-type</text><text x="200" y="250">p-type</text></g>
   <path d="M124 170V130M276 170V130M200 146V130" stroke="${INKP}" stroke-width="2"/>
   <rect x="164" y="162" width="72" height="8" fill="${PAPER_C}" stroke="${INKP}" stroke-width="1"/><rect x="164" y="162" width="72" height="8" fill="url(#hGlass)"/>
   <rect x="164" y="146" width="72" height="16" fill="${PAPER_C}" stroke="${INKP}" stroke-width="1.5"/><rect x="164" y="146" width="72" height="16" fill="url(#hMetal)"/><rect x="164" y="146" width="72" height="16" fill="${ORG}" opacity=".7" ${IN(2.9, "fade", 'data-d=".2"')}/>
   <text x="208" y="128" fill="${INKP}" ${MONO} font-size="11">gate</text>
   <path id="mcch" d="M124 132V176H276V132" fill="none" stroke="${ORG}" stroke-width="1.5" stroke-dasharray="3 4" ${IN(3.2)}/>` + dots("#mcch", 5, 2.2, ORG, 4, 'data-in="3.3"') +
   `<text x="365" y="210" text-anchor="middle" fill="${INKP}" ${COND} font-size="34">=</text>
   <path d="M400 200H460M520 200H600" stroke="${INKP}" stroke-width="2.5"/><circle cx="460" cy="200" r="4" fill="${INKP}"/><circle cx="520" cy="200" r="4" fill="${INKP}"/>
   <path d="M460 200L512 168" stroke="${INKP}" stroke-width="3" stroke-linecap="round" data-out="3"/>
   <path d="M460 200L520 200" stroke="${INKP}" stroke-width="3" stroke-linecap="round" ${IN(3, "fade", 'data-d=".15"')}/>` + flash(490, 200, 3) +
   `<path id="mcsw" d="M400 200H600" fill="none"/>` + dots("#mcsw", 5, 1.8, ORG, 4, 'data-in="3.2"') +
   PT(500, 250, "OFF", `text-anchor="middle" font-size="20" font-weight="700" ${IN(.6, "fade", 'data-out="2.9"')}`) +
   PT(500, 250, "ON", `text-anchor="middle" font-size="20" font-weight="700" fill="${ORG}" ${IN(3.1)}`) +
   `<text x="48" y="300" fill="${INKP}" ${MONO} font-size="11" ${IN(4.6)}>One chip holds millions to billions of these switches, all wired together.</text>` },
 { d: 6, cap: "Hundreds of steps of light-patterning, doping, depositing and etching build the transistors and copper wiring.", svg: PLATE(P + "microchip-2.jpg", "1.08 1 16 -8",
   CO(1, 330, 150, 280, 80, 250, "One die = one chip", 1.2)) + LT("Patterned wafer", "photolithography · doping · depositing · etching", 2.2) },
 { d: 7.5, cap: "Think of a city of billions of tiny light switches, linked by copper roads stacked floor upon floor, in a black box.", svg: PAPER("FIG. 4 · THE CITY ANALOGY", "EL-16") +
   `<rect x="92" y="250" width="456" height="30" fill="#d5d8dc" stroke="${INKP}" stroke-width="1.5" ${IN(.2)}/><text x="104" y="270" fill="${INKP}" ${MONO} font-size="11" ${IN(.2)}>silicon</text>` +
   sw + floors + vias +
   `<rect x="64" y="122" width="512" height="172" fill="none" stroke="${INKP}" stroke-width="8" ${IN(4.3, "draw", 'data-d="1"')}/>` +
   `<g ${COND} font-size="17" fill="${INKP}">
     <g ${IN(.5, "up")}><text x="48" y="48" fill="${ORG}" ${MONO} font-size="12">1</text><text x="66" y="48">Billions of tiny light switches</text></g>
     <g ${IN(2, "up")}><text x="48" y="72" fill="${ORG}" ${MONO} font-size="12">2</text><text x="66" y="72">Copper roads, stacked floor upon floor</text></g>
     <g ${IN(4.5, "up")}><text x="48" y="96" fill="${ORG}" ${MONO} font-size="12">3</text><text x="66" y="96">All sealed inside a protective black box</text></g></g>` }
  ] }; });
