/* How an LED makes light. Materials Explorer film, by NanPan. */
MXV.define("led", k => { const { PLATE, PAPER, PT, LT, CO, CHAP, flash, dots, cubes, IN, xml, P, INK, PAPER_C, ORG, BLUE, INKP, COND, MONO } = k;
  const NO = "EL-17";
  const LB = "#2b6cd8", YEL = "#e0a400", RED = "#d23a2a";   /* blue light, phosphor yellow, red light */
  const CT = (x, y, s, col, a = "") => `<text x="${x}" y="${y}" fill="${col}" ${COND} ${a}>${xml(s)}</text>`;   /* coloured text (PT always inks) */
  const halo = `stroke="${PAPER_C}" stroke-width="4" paint-order="stroke"`;

  /* a wavy light ray running straight up from (x, y0) to (x, y1), with an arrowhead */
  const wave = (x, y0, y1, amp, wl, col, t, more = "") => {
    let d = `M${x} ${y0}`; for (let y = y0 - 2; y >= y1 + 6; y -= 2) d += `L${(x + amp * Math.sin(2 * Math.PI * (y0 - y) / wl)).toFixed(1)} ${y}`;
    return `<path d="${d}V${y1}" fill="none" stroke="${col}" stroke-width="2" ${IN(t, "draw", `data-d=".6" ${more}`)}/>
      <path d="M${x - 5} ${y1 + 8}L${x} ${y1}L${x + 5} ${y1 + 8}" fill="none" stroke="${col}" stroke-width="2" ${IN(t + .5, "fade", `data-d=".2" ${more}`)}/>`; };
  /* a straight ray with an arrowhead that appears once the line has drawn */
  const ray = (x1, y1, x2, y2, col, t, w = 3) => {
    const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, bx = x2 - ux * 11, by = y2 - uy * 11;
    return `<path d="M${x1} ${y1}L${x2.toFixed(1)} ${y2}" stroke="${col}" stroke-width="${w}" ${IN(t, "draw", 'data-d=".7"')}/>
      <path d="M${(bx - uy * 6).toFixed(1)} ${(by + ux * 6).toFixed(1)}L${x2.toFixed(1)} ${y2}L${(bx + uy * 6).toFixed(1)} ${(by - ux * 6).toFixed(1)}Z" fill="${col}" ${IN(t + .6, "fade", 'data-d=".2"')}/>`; };

  /* FIG. 1: section through a 5 mm LED */
  const EPOXY = "M222 252V240H232V148A88 88 0 0 1 408 148V240H418V252Z";
  const ANODE = "M258 140H280V226H270V340H262V226H258Z";   /* the anode leg is the longer one */
  const CATH = "M290 160H300L328 196H352L380 160H390V226H378V318H370V226H290Z";   /* lead frame with the reflector cup */
  const WIRE = "M340 186C338 112 280 104 269 140";

  /* FIG. 2: chip layers, electrons up from below, holes down from above */
  let carriers = "";
  [200, 240, 280, 320].forEach((x, i) => { carriers += `<path id="le${i}" d="M${x} 222V166" fill="none"/>` + dots(`#le${i}`, 2, 1.5, INKP, 5, `data-in="${(.5 + i * .1).toFixed(1)}"`).replace("<circle ", i ? "<circle " : '<circle data-sfx="hum" data-sfx-d="4" '); });
  [220, 260, 300].forEach((x, i) => { carriers += `<path id="lh${i}" d="M${x} 104V154" fill="none"/>` + dots(`#lh${i}`, 2, 1.5, PAPER_C, 5, `stroke="${INKP}" stroke-width="1.6" data-in="${(1.3 + i * .1).toFixed(1)}"`); });
  const glows = [230, 270, 310].map((x, i) => `<circle cx="${x}" cy="160" r="10" fill="${LB}" opacity=".7" ${IN((2.3 + i * .2).toFixed(1), "grow", `data-d=".3" data-blink="${(.7 + i * .2).toFixed(1)}"`)}/>`).join("");
  const photons = [236, 276, 316].map((x, i) => wave(x, 150, 62, 3.5, 10, LB, +(2.6 + i * .25).toFixed(2))).join("");

  /* FIG. 3: blue chip under a yellow phosphor coat */
  const ends = [96, 143, 190, 237, 284], yb = 214, mid = x => 190 + (x - 190) * (258 - yb) / (258 - 64);
  const blueRays = ends.map((x, i) => ray(190, 258, x, 64, LB, +(.6 + i * .12).toFixed(2))).join("");
  const yellowRays = [1, 3, 4].map((j, i) => ray(+mid(ends[j]).toFixed(1), yb, ends[j], 64, YEL, +(3 + i * .25).toFixed(2), 4)).join("");
  let grains = ""; for (let i = 0; i < 26; i++) { const x = 136 + ((i * 37) % 108), y = 218 + ((i * 23) % 44); if (y > 236 && (x < 130 + (y - 236) * .77 + 4 || x > 250 - (y - 236) * .77 - 4)) continue; if (y > 254 && x > 172 && x < 208) continue; grains += `<circle cx="${x}" cy="${y}" r="2.2" fill="${YEL}"/>`; }

  /* FIG. 4: two waterfalls, tall step and short step */
  const fall = (x0, top, id, col, wl, t) => {
    const xe = x0 + 120, xd = xe + 8;
    return `<path d="M${x0} ${top}H${xe}V250H${xe + 100}V290H${x0}Z" fill="${PAPER_C}"/><path d="M${x0} ${top}H${xe}V250H${xe + 100}V290H${x0}Z" fill="url(#hCeram)" stroke="${INKP}" stroke-width="1.5"/>
      <path d="M${x0} ${top}H${xe}V250H${xe + 100}" fill="none" stroke="${INKP}" stroke-width="3"/>
      <path id="${id}" d="M${x0 + 4} ${top - 8}H${xe - 6}Q${xd} ${top - 8} ${xd} ${top + 8}V244" fill="none"/>` + dots("#" + id, 3, 2.1, INKP, 5, `data-in="${t}"`) +
      `<circle cx="${xd + 4}" cy="244" r="11" fill="${col}" opacity=".7" ${IN(t + 1, "grow", 'data-d=".3" data-blink=".7"')}/>` +
      wave(xd + 28, 238, 150, 4, wl, col, t + 1.2) +
      `<g ${IN(t + .6, "fade")}><path d="M${xe + 4} ${top}H${xe + 86}" stroke="${BLUE}" stroke-width="1" stroke-dasharray="4 3"/>
      <path d="M${xe + 80} ${top + 2}V248M${xe + 76} ${top + 10}L${xe + 80} ${top + 2}L${xe + 84} ${top + 10}M${xe + 76} 240L${xe + 80} 248L${xe + 84} 240" fill="none" stroke="${BLUE}" stroke-width="1.2"/></g>`; };

  return { title: "How an LED makes light", poster: 4, scenes: [
  { d: 6.5, cap: "An LED is a crystal that turns electricity straight into light, instead of heating a wire until it glows.", svg: PLATE(P + "led-1.jpg", "1 1.06 -10 -6",
    CO(1, 346, 197, 410, 236, 420, "5 mm LED: epoxy lens", 1.4) + CO(2, 371, 286, 405, 300, 420, "Metal legs (leads)", 2.8)) + LT("LED", "EL-17 · light-emitting diode · GaN chip", .5) },

  { d: 1.8, cap: "Inside a 5 mm LED.", svg: CHAP("01", "Inside a 5 mm LED") },

  { d: 9, cap: "Cut one in half: a tiny chip sits in a shiny reflector cup, wired with gold and sealed in epoxy.", svg: PAPER("FIG. 1 · SECTION A–A", NO) +
    `<g fill="none" stroke="${INKP}" stroke-width="1.5" ${IN(.2, "draw", 'data-d="1"')}><path d="${EPOXY}"/><path d="${ANODE}"/><path d="${CATH}"/></g>
    <g ${IN(1.3, "wipe", 'data-d="1.6"')}>
      <path d="${EPOXY}" fill="${PAPER_C}"/><path d="${EPOXY}" fill="url(#hPlast)" opacity=".55" stroke="${INKP}" stroke-width="1.5"/>
      <path d="${ANODE}" fill="${PAPER_C}"/><path d="${ANODE}" fill="url(#hMetal)" stroke="${INKP}" stroke-width="1.5"/>
      <path d="${CATH}" fill="${PAPER_C}"/><path d="${CATH}" fill="url(#hMetal)" stroke="${INKP}" stroke-width="1.5"/>
      <path d="M300 160L328 196H352L380 160" fill="none" stroke="#9aa3ab" stroke-width="2.5"/>
      <rect x="332" y="186" width="16" height="10" fill="#d5d8dc" stroke="${INKP}" stroke-width="1.2"/><rect x="332" y="186" width="16" height="3" fill="${LB}"/>
      <path d="${WIRE}" fill="none" stroke="${PAPER_C}" stroke-width="5"/><path d="${WIRE}" fill="none" stroke="${INKP}" stroke-width="1.6"/></g>
    <path id="ledsec" d="M206 100H434" fill="none"/><path d="M0 -52V222" stroke="${BLUE}" stroke-width="1.5" stroke-dasharray="6 4" data-move="#ledsec" data-period="1.6" data-from="1.3" data-once data-in="1.3" data-out="3"/>
    <g ${IN(3, "fade")}><path d="M232 244V278M408 244V278" stroke="${BLUE}" stroke-width="1" stroke-dasharray="3 3"/>
      <path d="M233 272H407M241 268L233 272L241 276M399 268L407 272L399 276" fill="none" stroke="${BLUE}" stroke-width="1.2"/>
      <text x="320" y="290" text-anchor="middle" fill="${BLUE}" ${MONO} font-size="11">5 mm</text></g>` +
    PT(252, 312, "+ anode", `text-anchor="end" font-size="15" ${IN(3.2)}`) + PT(388, 312, "− cathode", `font-size="15" ${IN(3.2)}`) +
    `<circle cx="340" cy="191" r="13" fill="${ORG}" opacity=".6" ${IN(7.2, "grow", 'data-d=".3" data-blink=".8"')}/>` +
    `<g stroke="${ORG}" stroke-width="2.5" fill="none" ${IN(7.4, "draw", 'data-d=".8"')}><path d="M340 184V40"/><path d="M333 191L317 182V40"/><path d="M347 191L363 182V40"/></g>
    <path d="M312 49L317 40L322 49M335 49L340 40L345 49M358 49L363 40L368 49" fill="none" stroke="${ORG}" stroke-width="2.5" ${IN(8, "fade", 'data-d=".2"')}/>` +
    CO(1, 270, 90, 190, 64, 160, "Epoxy lens", 3.2, "6.4", true) + CO(2, 340, 191, 420, 80, 440, "Semiconductor chip", 4, "", true) +
    CO(3, 289, 120, 200, 152, 170, "Gold bond wire", 5, "", true) + CO(4, 378, 165, 440, 232, 460, "Silver-plated cup", 6.6, "", true) },

  { d: 8, cap: "Electrons flow in from one side, holes from the other. Where they meet, in the InGaN layer, they give off light.", svg: PAPER("FIG. 2 · INSIDE THE CHIP", NO) +
    `<rect x="60" y="100" width="280" height="48" fill="url(#hCeram)" opacity=".45" stroke="${INKP}" stroke-width="1.5"/>
    <rect x="60" y="148" width="280" height="24" fill="${LB}" fill-opacity=".22" stroke="${INKP}" stroke-width="1.5"/>
    <rect x="60" y="172" width="280" height="54" fill="url(#hCeram)" opacity=".45" stroke="${INKP}" stroke-width="1.5"/>
    <rect x="60" y="226" width="280" height="54" fill="url(#hGlass)" stroke="${INKP}" stroke-width="1.5"/>
    <rect x="60" y="100" width="280" height="180" fill="none" stroke="${INKP}" stroke-width="1.5"/>
    <g ${MONO} font-size="11" fill="${INKP}" ${halo}><text x="70" y="128">GaN</text><text x="70" y="165">InGaN</text><text x="70" y="203">GaN</text><text x="70" y="250">Sapphire base</text><text x="70" y="265">(growth wafer)</text></g>` +
    carriers + glows + photons +
    `<g ${IN(.6, "up")}><circle cx="378" cy="114" r="5" fill="${INKP}"/>${PT(392, 120, "Electrons (−)", 'font-size="18" font-weight="700"')}<text x="392" y="138" fill="${INKP}" ${MONO} font-size="11">flow in from below</text></g>
    <g ${IN(1.4, "up")}><circle cx="378" cy="168" r="5" fill="${PAPER_C}" stroke="${INKP}" stroke-width="1.6"/>${PT(392, 174, "Holes (+)", 'font-size="18" font-weight="700"')}<text x="392" y="192" fill="${INKP}" ${MONO} font-size="11">missing electrons, from above</text></g>
    <g ${IN(2.6, "up")}><circle cx="378" cy="222" r="7" fill="${LB}" opacity=".7"/>${CT(392, 228, "They meet: light", LB, 'font-size="18" font-weight="700"')}<text x="392" y="246" fill="${INKP}" ${MONO} font-size="11">in the thin InGaN layer</text></g>` +
    PT(40, 310, "The size of the material's energy gap sets the colour. InGaN's gives blue.", `font-size="17" ${IN(4.4, "up")}`) },

  { d: 6, cap: "Each colour needs its own crystal. Choosing the material chooses the colour, so no filters are needed.", svg: PLATE(P + "led-2.jpg", "1.1 1.03 8 -4",
    CO(1, 183, 116, 230, 40, 250, "Blue: InGaN crystal", 1) + CO(2, 405, 116, 360, 300, 340, "Red: AlGaInP crystal", 2.4)) },

  { d: 8, cap: "There is no white semiconductor. A white LED is a blue LED under a yellow phosphor: blue plus yellow looks white.", svg: PAPER("FIG. 3 · WHITE LED", NO) +
    `<path d="M100 290V236H130L156 270H224L250 236H280V290Z" fill="${PAPER_C}"/><path d="M100 290V236H130L156 270H224L250 236H280V290Z" fill="url(#hMetal)" stroke="${INKP}" stroke-width="1.5"/>
    <g ${IN(2.2, "fade", 'data-d=".6"')}><path d="M130 236L156 270H224L250 236V214H130Z" fill="${YEL}" fill-opacity=".28" stroke="${YEL}" stroke-width="1.5"/>${grains}</g>
    <rect x="176" y="258" width="28" height="12" fill="#d5d8dc" stroke="${INKP}" stroke-width="1.2"/><rect x="176" y="258" width="28" height="4" fill="${LB}"/>` +
    blueRays + yellowRays +
    CO(1, 190, 264, 290, 272, 310, "Blue LED chip", .4, "", true) + CO(2, 238, 226, 300, 212, 320, "Yellow phosphor (YAG:Ce)", 2.4, "", true) +
    `<g ${IN(4.2, "up")}><rect x="360" y="74" width="50" height="50" fill="${LB}"/><text x="385" y="146" text-anchor="middle" fill="${INKP}" ${MONO} font-size="11">blue</text></g>
    <g ${IN(4.6, "up")}><text x="430" y="108" text-anchor="middle" fill="${INKP}" ${COND} font-size="28">+</text><rect x="450" y="74" width="50" height="50" fill="${YEL}"/><text x="475" y="146" text-anchor="middle" fill="${INKP}" ${MONO} font-size="11">yellow</text></g>
    <g ${IN(5.2, "up")}><text x="520" y="108" text-anchor="middle" fill="${INKP}" ${COND} font-size="28">=</text><rect x="540" y="74" width="50" height="50" fill="#fff" stroke="${INKP}" stroke-width="1.5"/><text x="565" y="146" text-anchor="middle" fill="${INKP}" ${MONO} font-size="11">looks white</text></g>` +
    PT(40, 316, "No white semiconductor: a white LED is a blue LED in a yellow coat.", `font-size="17" font-weight="700" ${IN(6, "up")}`) },

  { d: 7.5, cap: "Like a waterfall for electrons: each tumbles down a fixed step and throws off a flash. Taller step, bluer light.", svg: PAPER("FIG. 4 · WATERFALL ANALOGY", NO) +
    fall(80, 120, "wf1", LB, 9, .3) + fall(380, 190, "wf2", RED, 18, 2.6) +
    CT(190, 316, "Tall step: bluer light", LB, `text-anchor="middle" font-size="17" font-weight="700" ${IN(1.8, "up")}`) +
    CT(490, 316, "Short step: redder light", RED, `text-anchor="middle" font-size="17" font-weight="700" ${IN(4.1, "up")}`) +
    PT(40, 60, "Electron = water   ·   step = the energy gap in the crystal", `font-size="17" font-weight="700" ${IN(5.2, "up")}`) }
  ] }; });
