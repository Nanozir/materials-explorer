/* How a circuit board works. Materials Explorer film, by NanPan. */
MXV.define("pcb", k => { const { PLATE, PAPER, PT, LT, CO, CHAP, flash, dots, cubes, IN, xml, P, INK, PAPER_C, ORG, BLUE, INKP, COND, MONO } = k;
  const NO = "EL-19";
  const CU = "#c87533", GRN = "#2f7a4d", FR = "#ece0b0", AU = "#d9a92e", SN = "#b9bfc5";   /* copper, solder mask, FR-4, gold finish, solder */
  const sub = (x, y, s, t) => `<text x="${x}" y="${y}" fill="${INKP}" ${MONO} font-size="10.5" ${t == null ? "" : IN(t)}>${xml(s)}</text>`;

  /* FIG. 1: exploded layer stack, built from the core outwards. Pad column centred on x = 196. */
  const weft = s => { let d = ""; for (let x = 150; x <= 380; x += 2) d += (d ? "L" : "M") + x + " " + (219 - s * 9 * Math.cos(Math.PI * (x - 166) / 28)).toFixed(1); return d; };
  const warp = Array.from({ length: 8 }, (_, i) => `<ellipse cx="${166 + i * 28}" cy="219" rx="10" ry="5" fill="#fbf5df" stroke="${BLUE}" stroke-width=".9"/>`).join("");
  const lab = (y, x0, name, s1, s2, t) => `<g ${IN(t, "up")}><path d="M${x0} ${y - 4}H396" stroke="${INKP}" stroke-width="1"/>${PT(402, y, name, 'font-size="16" font-weight="700"')}${sub(402, y + 13, s1)}${s2 ? sub(402, y + 26, s2) : ""}</g>`;
  const stack =
    `<g ${IN(.3)}><rect x="150" y="192" width="230" height="54" fill="${FR}" stroke="${INKP}" stroke-width="1.5"/><clipPath id="pcbcore"><rect x="150" y="192" width="230" height="54"/></clipPath>
      <g clip-path="url(#pcbcore)">${warp}<path d="${weft(1)}" fill="none" stroke="${BLUE}" stroke-width="1.4"/><path d="${weft(-1)}" fill="none" stroke="${BLUE}" stroke-width="1.4"/></g></g>
    <g ${IN(.8, "up")}><rect x="150" y="266" width="230" height="7" fill="${CU}" stroke="${INKP}" stroke-width="1"/><rect x="150" y="286" width="230" height="7" fill="${GRN}" stroke="${INKP}" stroke-width="1"/></g>
    <g ${IN(1.4, "up")} fill="${CU}" stroke="${INKP}" stroke-width="1"><rect x="150" y="164" width="12" height="8"/><rect x="176" y="164" width="124" height="8"/><rect x="316" y="164" width="56" height="8"/></g>
    <rect x="176" y="142" width="40" height="5" fill="${AU}" stroke="${INKP}" stroke-width=".8" ${IN(2, "up")}/>
    <g ${IN(2.6, "up")} fill="${GRN}" stroke="${INKP}" stroke-width="1"><rect x="150" y="116" width="22" height="8"/><rect x="220" y="116" width="160" height="8"/></g>
    <g ${IN(3.2, "up")}><rect x="236" y="76" width="36" height="13" fill="#fff" stroke="${INKP}"/><rect x="316" y="76" width="40" height="13" fill="#fff" stroke="${INKP}"/>
      <g ${MONO} font-size="9.5" fill="${INKP}" text-anchor="middle"><text x="254" y="86">R4</text><text x="336" y="86">C12</text></g></g>
    <g ${IN(3.8, "up")}><rect x="186" y="28" width="100" height="14" fill="${INKP}"/><rect x="186" y="28" width="20" height="14" fill="${PAPER_C}"/><rect x="186" y="28" width="20" height="14" fill="url(#hMetal)" stroke="${INKP}" stroke-width="1.2"/>
      <path d="M174 64C178 52 184 45 186 42H206C208 45 214 52 218 64Z" fill="${SN}" stroke="${INKP}" stroke-width="1.2"/></g>
    <path d="M196 20V300" stroke="${BLUE}" stroke-width="1" stroke-dasharray="4 4" ${IN(4.4, "draw", 'data-d=".8"')}/>`;
  const stackLabels =
    lab(282, 382, "Copper + mask", "the same again underneath", "", 1) +
    lab(214, 382, "FR-4 core", "glass-fibre cloth in epoxy", "pale yellow, flame retardant", .5) +
    lab(172, 374, "Copper foil", "about 35 µm, etched into tracks", "", 1.6) +
    `<g ${IN(2.2, "up")}><path d="M106 144H174" stroke="${INKP}" stroke-width="1"/>${PT(24, 140, "Pad finish", 'font-size="16" font-weight="700"')}${sub(24, 153, "solder, or")}${sub(24, 166, "nickel + gold")}</g>` +
    lab(124, 382, "Solder mask", "the green colour comes from here", "", 2.8) +
    lab(86, 358, "Silkscreen", "white ink labels", "", 3.4) +
    lab(52, 222, "Solder joint", "SAC305 · mostly tin, lead-free", "", 4);

  /* FIG. 2: etching, seen from above. Three parallel tracks from part A to part B, 20 px apart, with 45-degree bends. */
  const tr = i => `M356 ${120 + 20 * i}H${(420 - 8.3 * i).toFixed(1)}L${(500 - 8.3 * i).toFixed(1)} ${200 + 20 * i}H516`;
  const TRACKS = [0, 1, 2].map(tr).concat(["M546 178V100H590", "M326 182V270H290"]);
  const PADS = [[350, 114], [350, 134], [350, 154], [508, 194], [508, 214], [508, 234], [540, 172], [320, 176]];
  const copper = (col, w, pw) => TRACKS.map(d => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round"/>`).join("") +
    PADS.map(([x, y]) => `<rect x="${x - pw}" y="${y - pw}" width="${12 + 2 * pw}" height="${12 + 2 * pw}" fill="${col}"/>`).join("");
  const step = (n, y, name, s, t) => `<g ${IN(t, "up")}><text x="40" y="${y}" fill="${ORG}" ${MONO} font-size="12">${n}</text>${PT(58, y, name, 'font-size="17"')}${sub(58, y + 16, s)}</g>`;
  const paths = [0, 1, 2].map(i => `<path id="pcbt${i}" d="${tr(i)}" fill="none"/>`).join("");
  const current = [0, 1, 2].map(i => dots(`#pcbt${i}`, 3, 2, ORG, 4, `data-in="${(6 + i * .1).toFixed(1)}"`)).join("").replace("<circle ", '<circle data-sfx="hum" data-sfx-d="2.4" ');

  /* FIG. 4: city map. Roads = copper over a green kerb, buildings = parts, street signs = silkscreen */
  const ROADS = ["M150 138H200L248 186H260", "M340 186H404L450 140H500", "M340 224H420L452 256H470", "M48 270H170L216 224H260", "M540 160V230L570 260V300"];
  const roads = ROADS.map((d, i) => `<path id="pcbr${i}" d="${d}" fill="none" stroke="${GRN}" stroke-width="18" ${IN((.4 + i * .15).toFixed(2), "draw", 'data-d=".8"')}/>
    <path d="${d}" fill="none" stroke="${CU}" stroke-width="8" ${IN((.5 + i * .15).toFixed(2), "draw", 'data-d=".8"')}/>`).join("");
  const bld = (x, y, w, h, t) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${INKP}" ${IN(t, "grow", 'data-d=".3"')}/>`;
  const sign = (x, y, s, t) => `<g ${IN(t, "grow", 'data-d=".25"')}><rect x="${x}" y="${y}" width="${s.length * 7 + 12}" height="15" fill="#fff" stroke="${INKP}"/><text x="${x + 6}" y="${y + 11}" fill="${INKP}" ${MONO} font-size="10.5">${s}</text></g>`;
  const legend = (x, y, sw, s, t) => `<g ${IN(t, "up")}>${sw}${PT(x + 34, y + 5, s, 'font-size="17"')}</g>`;
  const traffic = [0, 1, 2, 3].map(i => dots(`#pcbr${i}`, 2, 2.4 + i * .3, ORG, 3.5, `data-in="${(4 + i * .2).toFixed(1)}"`)).join("");

  return { title: "How a circuit board works", poster: 4, scenes: [
  { d: 6.5, cap: "A circuit board holds the parts of a device and wires them together with flat copper tracks, not loose wires.", svg: PLATE(P + "pcb-1.jpg", "1 1.08 -16 8",
    CO(1, 196, 165, 236, 226, 256, "Chip, soldered to pads", 1.4) + CO(2, 366, 120, 410, 56, 440, "Flat copper tracks", 2.8)) + LT("Printed circuit board", "EL-19 · FR-4 · copper · solder mask", .5, "5.8") },

  { d: 1.8, cap: "Inside the board.", svg: CHAP("01", "Inside the board") },

  { d: 9, cap: "It is a layered sandwich: a glass-fibre and epoxy core, copper foil, a green solder mask and white silkscreen.", svg: PAPER("FIG. 1 · EXPLODED LAYER STACK", NO) +
    stack + stackLabels },

  { d: 8.5, cap: "A coating marks where tracks stay; chemicals etch the rest away. The copper roads left behind carry current between parts.", svg: PAPER("FIG. 2 · ETCHING", NO) +
    `<rect x="290" y="70" width="300" height="226" fill="${FR}" stroke="${INKP}" stroke-width="1.5"/>` + copper(CU, 8, 0) +
    `<rect x="290" y="70" width="300" height="226" fill="${CU}" stroke="${INKP}" stroke-width="1.5" ${IN(.3, "fade", 'data-out="3.9"')}/>` +
    `<rect x="290" y="70" width="300" height="226" fill="${BLUE}" opacity=".18" ${IN(2.6, "wipe", 'data-d="1.1" data-out="4.2"')}/>` +
    `<g ${IN(1.4, "fade", 'data-out="5"')}>${copper(BLUE, 10, 1)}</g>` +
    `<g ${IN(5.4, "grow", 'data-d=".3"')}><rect x="298" y="104" width="50" height="72" fill="${INKP}"/><rect x="524" y="184" width="50" height="72" fill="${INKP}"/>
      <g ${MONO} font-size="10.5" fill="#fff" text-anchor="middle"><text x="323" y="144">A</text><text x="549" y="224">B</text></g></g>` +
    paths + current +
    step(1, 96, "Copper foil on the board", "copper-clad laminate", .3) + step(2, 144, "A coating marks the tracks", "light-sensitive coating", 1.4) +
    step(3, 192, "Chemicals etch the rest", "uncovered copper is removed", 2.6) + step(4, 240, "Copper roads join the parts", "current flows along them", 5.6) },

  { d: 6, cap: "Holes are drilled and plated with copper. They link tracks on different layers, like lift shafts between floors.", svg: PLATE(P + "pcb-2.jpg", "1.06 1 12 -6",
    CO(1, 186, 206, 228, 150, 260, "Plated through-holes", 1) + CO(2, 274, 112, 310, 60, 330, "Thin copper track", 2.4)) },

  { d: 6, cap: "White silkscreen labels such as R147 show where each part goes, which helps with assembly and repair.", svg: PLATE(P + "pcb-3.jpg", "1 1.1 -10 6",
    `<rect x="112" y="41" width="37" height="17" fill="none" stroke="${ORG}" stroke-width="2" ${IN(.8, "grow", 'data-d=".3"')}/>` + CO(1, 130, 72, 205, 100, 225, "Silkscreen label: R147", 1) + CO(2, 332, 198, 380, 286, 410, "Pads waiting for a chip", 2.4)) + LT("Silkscreen", "white ink · epoxy or acrylic based", 3.4) },

  { d: 7.5, cap: "Think of a city map: tracks are roads, parts are buildings, the mask is the kerb and silkscreen the street signs.", svg: PAPER("FIG. 3 · CITY-MAP ANALOGY", NO) +
    legend(48, 44, `<path d="M48 44H72" stroke="${GRN}" stroke-width="12"/><path d="M48 44H72" stroke="${CU}" stroke-width="5"/>`, "Copper tracks = roads", .3) +
    legend(336, 44, `<rect x="336" y="37" width="24" height="14" fill="${INKP}"/>`, "Parts = buildings", 1.6) +
    legend(48, 72, `<path d="M48 66H72M48 78H72" stroke="${GRN}" stroke-width="4"/>`, "Solder mask = kerb", 3) +
    legend(336, 72, `<rect x="336" y="65" width="24" height="14" fill="#fff" stroke="${INKP}"/>`, "Silkscreen = street signs", 3.6) +
    `<rect x="48" y="96" width="544" height="204" fill="none" stroke="${INKP}" stroke-width="1"/>` + roads +
    bld(260, 170, 80, 70, 1.6) + bld(110, 128, 40, 20, 1.75) + bld(470, 250, 36, 20, 1.9) + bld(500, 118, 80, 42, 2.05) +
    sign(108, 108, "R4", 3.6) + sign(284, 150, "U1", 3.75) + sign(470, 276, "C12", 3.9) + sign(526, 100, "J1", 4.05) +
    traffic }
  ] }; });
