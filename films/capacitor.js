/* How a capacitor works. Materials Explorer film, by NanPan. */
MXV.define("capacitor", k => { const { PLATE, PAPER, PT, LT, CO, CHAP, flash, dots, cubes, IN, xml, P, INK, PAPER_C, ORG, BLUE, INKP, COND, MONO } = k;
  const NO = "EL-15";

  /* FIG. 1: two plates, one insulator, charge piling up */
  const plus = Array.from({ length: 8 }, (_, i) => `<text x="${229 + i * 26}" y="146" text-anchor="middle" fill="${ORG}" ${MONO} font-size="20" font-weight="700" ${IN((1 + i * .22).toFixed(2), "grow", 'data-d=".2"')}>+</text>`).join("");
  const minus = Array.from({ length: 8 }, (_, i) => `<text x="${229 + i * 26}" y="228" text-anchor="middle" fill="${INKP}" ${MONO} font-size="20" font-weight="700" ${IN((1 + i * .22).toFixed(2), "grow", 'data-d=".2"')}>−</text>`).join("");
  const field = Array.from({ length: 7 }, (_, i) => { const x = 242 + i * 26; return `<path d="M${x} 154V208M${x - 4} 201L${x} 208L${x + 4} 201" fill="none" stroke="${INKP}" stroke-width="1.2" ${IN((3.1 + i * .08).toFixed(2), "fade", 'data-d=".4"')}/>`; }).join("");

  /* FIG. 2: rolled foils (top view) and a magnified section of the layers */
  const spiral = (r0, pitch, turns, cx, cy) => { let d = ""; for (let a = 0; a <= turns * 2 * Math.PI; a += .12) { const r = r0 + pitch * a / (2 * Math.PI); d += (d ? "L" : "M") + (cx + r * Math.cos(a)).toFixed(1) + " " + (cy + r * Math.sin(a)).toFixed(1); } return d; };
  let edge = "", ex = 440; for (let i = 0; ex > 292; i++) { const dpt = 10 + (i % 3) * 5; edge += `H${ex - 5}V${120 - dpt}H${ex - 11}V120`; ex -= 16; } edge += "H280";
  const foil1 = `M280 90H440V120${edge}Z`, oxide = `M440 120${edge}`;

  /* FIG. 3: MLCC section with alternating nickel electrodes */
  const elec = Array.from({ length: 11 }, (_, i) => { const y = 122 + i * 9.6; return i % 2 ? `M216 ${y.toFixed(1)}H444` : `M196 ${y.toFixed(1)}H424`; }).join("");
  const cap = flip => {
    return `<rect x="${flip ? 444 : 136}" y="104" width="60" height="132" fill="#d5d8db" stroke="${INKP}" stroke-width="1.5"/>
      <rect x="${flip ? 444 : 140}" y="108" width="56" height="124" fill="#8d949a"/>
      <rect x="${flip ? 444 : 144}" y="112" width="52" height="116" fill="#c98a5a"/><rect x="${flip ? 444 : 144}" y="112" width="52" height="116" fill="url(#hMetal)"/>`; };

  /* FIG. 4: water tower analogy */
  const bands = Array.from({ length: 5 }, (_, i) => `<rect x="94" y="${128 - i * 12}" width="92" height="12" fill="${BLUE}" opacity=".35" ${IN((.5 + i * .35).toFixed(2), "fade", `data-d=".3" ${i >= 3 ? `data-out="${(4.6 + (4 - i) * .5).toFixed(1)}"` : ""}`)}/>`).join("");
  const house = x => `<path d="M${x} 290V246L${x + 30} 222L${x + 60} 246V290Z" fill="${PAPER_C}" stroke="${INKP}" stroke-width="1.5"/><rect x="${x + 22}" y="262" width="16" height="28" fill="none" stroke="${INKP}"/><path d="M${x + 30} 310V290" stroke="${INKP}" stroke-width="3"/>`;

  return { title: "How a capacitor works", poster: 4, scenes: [
  { d: 6.5, cap: "A capacitor stores a small amount of electrical energy, and can release it almost instantly.", svg: PLATE(P + "capacitor-1.jpg", "1 1.08 -16 8",
    CO(1, 335, 62, 385, 28, 400, "Aluminium electrolytic", 1.4) + CO(2, 528, 152, 500, 270, 470, "Ceramic disc", 2.8)) + LT("Capacitor", "EL-15 · electrodes + dielectric", .5) },

  { d: 1.8, cap: "Two plates and a gap.", svg: CHAP("01", "Two plates and a gap") },

  { d: 7.5, cap: "Two conductors with a thin insulator between them. Charge piles up: plus on one plate, minus on the other.", svg: PAPER("FIG. 1 · PRINCIPLE", NO) +
    `<path id="cw1" d="M90 170V96H320V112" fill="none" stroke="${INKP}" stroke-width="2"/><path id="cw2" d="M320 248V262H90V186" fill="none" stroke="${INKP}" stroke-width="2"/>
    <path d="M70 170H110" stroke="${INKP}" stroke-width="3"/><path d="M80 186H100" stroke="${INKP}" stroke-width="6"/>` +
    PT(118, 166, "+", `font-size="16" font-weight="700"`) + PT(118, 200, "supply", `font-size="15"`) +
    `<rect x="200" y="126" width="240" height="108" fill="url(#hPlast)" opacity=".35"/>
    <rect x="200" y="112" width="240" height="14" fill="${PAPER_C}" stroke="${INKP}" stroke-width="1.5"/><rect x="200" y="112" width="240" height="14" fill="url(#hMetal)"/>
    <rect x="200" y="234" width="240" height="14" fill="${PAPER_C}" stroke="${INKP}" stroke-width="1.5"/><rect x="200" y="234" width="240" height="14" fill="url(#hMetal)"/>` +
    dots("#cw1", 5, 1.6, ORG, 4, 'data-in=".6" data-out="3.6"').replace("<circle ", '<circle data-sfx="hum" data-sfx-d="3" ') + dots("#cw2", 5, 1.6, ORG, 4, 'data-in=".6" data-out="3.6"') +
    plus + minus + field +
    CO(1, 431, 119, 470, 72, 490, "Conductor (plate)", 1.4, "", true) + CO(2, 430, 180, 470, 180, 490, "Thin insulator", 2.6, "", true) +
    PT(40, 304, "Energy is held in the electric field between the plates.", `font-size="17" ${IN(4.4, "up")}`) },

  { d: 6, cap: "These cans are aluminium electrolytics. They store far more charge for the price, so power supplies use them for smoothing.", svg: PLATE(P + "capacitor-2.jpg", "1.08 1 12 -6",
    CO(1, 400, 222, 330, 130, 300, "Aluminium electrolytics", 1) + CO(2, 222, 318, 190, 222, 170, "Printed value", 2.4)) },

  { d: 9, cap: "Inside the can, two aluminium foils are rolled up with paper soaked in liquid. A thin oxide skin on the etched foil is the insulator.", svg: PAPER("FIG. 2 · ELECTROLYTIC, ROLL AND DETAIL", NO) +
    `<circle cx="130" cy="176" r="104" fill="none" stroke="url(#hMetal)" stroke-width="8"/><circle cx="130" cy="176" r="108" fill="none" stroke="${INKP}" stroke-width="1.5"/><circle cx="130" cy="176" r="100" fill="none" stroke="${INKP}" stroke-width="1"/>
    <path d="${spiral(10, 10, 8, 130, 176)}" fill="none" stroke="${INKP}" stroke-width="2" ${IN(.2, "draw", 'data-d="1.6"')}/>
    <path d="${spiral(15, 10, 7.6, 130, 176)}" fill="none" stroke="#7d848b" stroke-width="2" ${IN(.5, "draw", 'data-d="1.6"')}/>` +
    `<text x="130" y="306" text-anchor="middle" fill="${INKP}" ${MONO} font-size="11">TOP VIEW OF THE ROLL</text>
    <g ${IN(2, "fade", 'data-d=".4"')}><rect x="198" y="164" width="22" height="22" fill="none" stroke="${BLUE}" stroke-width="1.5"/><path d="M220 164L280 70M220 186L280 270" stroke="${BLUE}" stroke-width="1" stroke-dasharray="4 3"/></g>
    <g ${IN(2.2, "wipe", 'data-d="1"')}><rect x="280" y="70" width="160" height="200" fill="${PAPER_C}"/><rect x="280" y="70" width="160" height="200" fill="url(#hGlass)"/>
      <path d="${foil1}" fill="${PAPER_C}"/><path d="${foil1}" fill="url(#hMetal)" stroke="${INKP}" stroke-width="1"/>
      <path d="${oxide}" fill="none" stroke="${ORG}" stroke-width="2.5"/>
      <rect x="280" y="204" width="160" height="26" fill="${PAPER_C}"/><rect x="280" y="204" width="160" height="26" fill="url(#hMetal)" stroke="${INKP}" stroke-width="1"/>
      <rect x="280" y="70" width="160" height="200" fill="none" stroke="${BLUE}" stroke-width="1.5"/></g>` +
    CO(1, 395, 98, 452, 80, 470, "Etched anode foil", 3, "6.4", true) + CO(2, 425, 124, 452, 134, 470, "Oxide = insulator", 4.1, "", true) +
    CO(3, 425, 165, 452, 180, 470, "Paper + electrolyte", 5.2, "", true) + CO(4, 425, 217, 452, 232, 470, "Cathode foil", 6.7, "", true) },

  { d: 7.5, cap: "The tiny ceramic chips in phones stack hundreds of ceramic layers, with nickel electrodes in between.", svg: PAPER("FIG. 3 · SECTION OF AN MLCC", NO) +
    `<rect x="160" y="110" width="320" height="120" fill="none" stroke="${INKP}" stroke-width="1.5" ${IN(.2, "draw", 'data-d=".8"')}/>
    <g ${IN(.9, "wipe", 'data-d="1.4"')}><rect x="160" y="110" width="320" height="120" fill="${PAPER_C}" stroke="${INKP}" stroke-width="1.5"/><rect x="160" y="110" width="320" height="120" fill="url(#hCeram)" opacity=".45"/>
      <path d="${elec}" stroke="#5f666d" stroke-width="3.2"/>${cap(false)}${cap(true)}</g>` +
    CO(1, 250, 170, 230, 70, 216, "Barium titanate ceramic", 2.4, "", true) + CO(2, 390, 198, 410, 282, 440, "Nickel electrodes", 3.4, "", true) +
    CO(3, 474, 140, 440, 64, 410, "Cu + Ni + Sn ends", 4.4, "", true) +
    `<text x="40" y="262" fill="${INKP}" ${MONO} font-size="11" ${IN(5.2)}>11 layers drawn; real ones stack hundreds.</text>
    <text x="40" y="306" fill="${INKP}" ${MONO} font-size="11" ${IN(5.8)}>About 1,000 of these sit in a high-end smartphone.</text>` },

  { d: 7.5, cap: "Like a water tower: it fills when there's spare supply, then tops up the pressure when everyone opens their taps.", svg: PAPER("FIG. 4 · WATER ANALOGY", NO) +
    `<path d="M100 142L84 290M180 142L196 290M92 220H188" stroke="${INKP}" stroke-width="2" fill="none"/>
    <path d="M40 290H600" stroke="${INKP}" stroke-width="1" stroke-dasharray="6 4"/>
    <path id="win" d="M30 92H94" fill="none" stroke="${INKP}" stroke-width="4"/><path id="wout" d="M140 140V310H540V290" fill="none"/><path d="M140 140V310H540" fill="none" stroke="${INKP}" stroke-width="4"/>
    ${bands}<rect x="92" y="76" width="96" height="66" fill="none" stroke="${INKP}" stroke-width="2"/>` +
    house(330) + house(420) + house(510) +
    dots("#win", 3, 1.2, BLUE, 4, 'data-in=".3" data-out="2.4"') + dots("#wout", 9, 2.2, BLUE, 4, 'data-in="3.6"') +
    flash(360, 262, 3.8) + flash(450, 262, 4.1).replace(' data-sfx="flash"', "") + flash(540, 262, 4.4) +
    PT(212, 104, "Fills up when there's spare supply", `font-size="17" ${IN(.8, "up")}`) +
    PT(450, 206, "Everyone opens their taps at once", `text-anchor="middle" font-size="17" ${IN(3.4, "up")}`) +
    PT(40, 42, "Water tower = capacitor   ·   houses = chips needing a quick burst", `font-size="17" font-weight="700" ${IN(5.2, "up")}`) }
  ] }; });
