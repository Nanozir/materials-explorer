/* How a pencil works. Materials Explorer film, by NanPan. */
MXV.define("pencil", k => { const { PLATE, PAPER, PT, LT, CO, CHAP, flash, dots, cubes, IN, xml, P, INK, PAPER_C, ORG, BLUE, INKP, COND, MONO } = k;
  const NO = "EC-24";
  const GR = "#55595e", PAINT = "#e2b51f", PINK = "#f0c9c0";   /* graphite core, lacquer paint, eraser */
  const WOOD = `<defs><pattern id="pcWood" width="40" height="7" patternUnits="userSpaceOnUse"><path d="M0 3.5C10 1.5 20 5.5 40 3.5" fill="none" stroke="${INKP}" stroke-width=".7"/></pattern></defs>`;

  /* FIG. 1: lengthwise section (eraser, ferrule, cedar, core) plus an end view of the two glued slats */
  const WOODP = "M118 89H470L540 103V117L470 131H118Z";
  const CORE = "M124 103H540L568 110L540 117H124Z";
  const ERASER = "M100 89H56Q48 89 48 97V123Q48 131 56 131H100Z";
  const FERR = "M92 83H146V89H92ZM92 131H146V137H92Z";
  const crimps = [104, 110, 128, 134].map(x => `M${x} 83V89M${x} 131V137`).join("");
  const hx = (cx, cy, r) => [0, 60, 120, 180, 240, 300].map(a => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)].map(v => v.toFixed(1)).join(" "));
  const HX = 480, HY = 236, HR = 62, hv = hx(HX, HY, HR);
  const SLAT_T = `M${hv[3]}L${hv[4]}L${hv[5]}L${hv[0]}H${HX + 12}A12 12 0 0 0 ${HX - 12} ${HY}Z`;
  const SLAT_B = `M${hv[3]}H${HX - 12}A12 12 0 0 0 ${HX + 12} ${HY}H${hv[0].split(" ")[0]}L${hv[1]}L${hv[2]}Z`;
  const HEXO = `M${hx(HX, HY, HR + 2.5).join("L")}Z`;

  /* FIG. 2: graphite sheets drawn in perspective, like a deck of cards */
  const HEXPAT = `<defs><pattern id="pcHex" width="24" height="13.86" patternUnits="userSpaceOnUse"><path d="M0 6.93L4 0H12L16 6.93L12 13.86H4ZM16 6.93H24" fill="none" stroke="${INKP}" stroke-width="1"/></pattern></defs>`;
  const SK = `scale(1,.4) skewX(-50)`;
  const sheet = `<rect width="170" height="60" fill="${PAPER_C}"/><rect width="170" height="60" fill="url(#pcHex)" stroke="${INKP}" stroke-width="1.6"/>`;
  const stack = [172, 154, 136, 118].map(y => `<g transform="translate(110 ${y}) ${SK}">${sheet}</g>`).join("");
  /* the pencil tip, drawn upright with its point at 0,0, then leaned back */
  const tip = `<g transform="rotate(-25)"><path d="M-22 -120V-58H22V-120Z" fill="${PAINT}" stroke="${INKP}" stroke-width="1.5"/>
    <path d="M-22 -58L-7 -18H7L22 -58Z" fill="${PAPER_C}"/><path d="M-22 -58L-7 -18H7L22 -58Z" fill="url(#pcWood)" stroke="${INKP}" stroke-width="1.5"/>
    <path d="M-7 -18L0 0L7 -18Z" fill="${GR}" stroke="${INKP}" stroke-width="1.5"/><path d="M-6 -14H6M-4.5 -10H4.5M-3 -6H3" stroke="${PAPER_C}" stroke-width=".8"/></g>`;
  const X0 = 400, X1 = 590, T0 = 3, PER = 3;
  let flakes = ""; for (let x = X0 + 4; x <= X1 - 4; x += 9) { const t = (T0 + (x - X0) / (X1 - X0) * PER + .05).toFixed(2), dy = (x * 7) % 3;
    flakes += `<path d="M${x - 5} ${247 + dy}L${x + 6} ${246 + dy}L${x + 5} ${249 + dy}L${x - 6} ${250 + dy}Z" fill="${GR}" ${IN(t, "fade", 'data-d=".2"')}/>`; }

  /* FIG. 3: hardness scale, clay vs graphite (proportions drawn for illustration only) */
  const grades = [["9H", .8, "#cfd1d3"], ["H", .58, "#a6a9ad"], ["HB", .46, "#7c8085"], ["B", .34, "#4e5257"], ["9B", .12, "#222427"]];
  const GX = i => 110 + i * 105, GT = i => +(1.4 + i).toFixed(1);
  const cols = grades.map(([g, c, ink], i) => { const x = GX(i), t = GT(i), h = 90, hc = Math.round(h * c);
    return `<g ${IN(t, "up", 'data-d=".35"')}><rect x="${x - 18}" y="96" width="36" height="${hc}" fill="${PAPER_C}"/><rect x="${x - 18}" y="96" width="36" height="${hc}" fill="url(#hCeram)"/>
      <rect x="${x - 18}" y="${96 + hc}" width="36" height="${h - hc}" fill="${GR}"/><rect x="${x - 18}" y="96" width="36" height="${h}" fill="none" stroke="${INKP}" stroke-width="1.5"/>
      <text x="${x}" y="210" text-anchor="middle" fill="${INKP}" ${MONO} font-size="16" font-weight="700">${g}</text></g>
      <path d="M${x - 36} 234C${x - 12} 228 ${x + 12} 240 ${x + 36} 232" fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round" ${IN(t + .2, "draw", 'data-d=".5"')}/>`; }).join("");

  return { title: "How a pencil works", poster: 4, scenes: [
  { d: 6.5, cap: "Despite the name, there is no lead in a pencil. The grey core is graphite mixed with clay.", svg: PLATE(P + "pencil-1.jpg", "1 1.08 -24 4",
    CO(1, 548, 118, 520, 200, 490, "Graphite + clay core, no lead", 1.4) + CO(2, 400, 100, 430, 36, 450, "Incense-cedar wood", 2.8)) + LT("Pencil", "EC-24 · graphite + clay core · cedar case", .5, "5.8") },

  { d: 1.8, cap: "Inside the pencil.", svg: CHAP("01", "Inside the pencil") },

  { d: 9.5, cap: "Cut it open: a graphite-and-clay core glued between two grooved cedar slats, then paint, a metal ferrule and an eraser.", svg: PAPER("FIG. 1 · SECTION A–A", NO) + WOOD +
    `<g fill="none" stroke="${INKP}" stroke-width="1.5" ${IN(.2, "draw", 'data-d="1"')}><path d="${ERASER}"/><path d="${WOODP}"/><path d="${CORE}"/><path d="${FERR}"/></g>
    <g ${IN(1.3, "wipe", 'data-d="1.6"')}>
      <path d="${ERASER}" fill="${PINK}"/><path d="${ERASER}" fill="url(#hPlast)" stroke="${INKP}" stroke-width="1.5"/>
      <path d="${WOODP}" fill="${PAPER_C}"/><path d="${WOODP}" fill="url(#pcWood)" stroke="${INKP}" stroke-width="1.5"/>
      <path d="M146 86H470V89H146ZM146 131H470V134H146Z" fill="${PAINT}" stroke="${INKP}" stroke-width="1"/>
      <path d="${CORE}" fill="${GR}"/><path d="${CORE}" fill="url(#hCeram)" opacity=".5" stroke="${INKP}" stroke-width="1.5"/>
      <path d="${FERR}" fill="${PAPER_C}"/><path d="${FERR}" fill="url(#hMetal)" stroke="${INKP}" stroke-width="1.5"/><path d="${crimps}" stroke="${INKP}" stroke-width="2.5"/></g>
    <path id="pcsec" d="M40 70H580" fill="none"/><path d="M0 0V80" stroke="${BLUE}" stroke-width="1.5" stroke-dasharray="6 4" data-move="#pcsec" data-period="1.6" data-from="1.3" data-once data-in="1.3" data-out="3"/>` +
    CO(1, 66, 110, 80, 175, 100, "Eraser", 2.8, "5.4", true) + CO(2, 120, 86, 150, 40, 170, "Aluminium ferrule", 3.5, "5.4", true) + CO(3, 430, 110, 400, 175, 380, "Graphite + clay core", 4.2, "5.4", true) +
    `<g ${IN(5.4, "fade")}><path d="M230 72V148" stroke="${BLUE}" stroke-width="1.5" stroke-dasharray="6 4"/><text x="230" y="66" text-anchor="middle" fill="${BLUE}" ${MONO} font-size="11">B</text><text x="230" y="162" text-anchor="middle" fill="${BLUE}" ${MONO} font-size="11">B</text>
      <text x="${HX}" y="${HY + 76}" text-anchor="middle" fill="${BLUE}" ${MONO} font-size="11">SECTION B–B</text></g>
    <g ${IN(5.6, "up", 'data-d=".4"')}><path d="${SLAT_B}" fill="${PAPER_C}"/><path d="${SLAT_B}" fill="url(#pcWood)" stroke="${INKP}" stroke-width="1.5"/></g>
    <g ${IN(6, "grow", 'data-d=".3"')}><circle cx="${HX}" cy="${HY}" r="12" fill="${GR}" stroke="${INKP}" stroke-width="1.5"/></g>
    <g ${IN(6.3, "fade", 'data-d=".4"')}><path d="${SLAT_T}" fill="${PAPER_C}"/><path d="${SLAT_T}" fill="url(#pcWood)" stroke="${INKP}" stroke-width="1.5"/></g>
    <path d="${HEXO}" fill="none" stroke="${PAINT}" stroke-width="4" ${IN(7, "draw", 'data-d=".6"')}/>` + flash(HX - 40, HY, 6.7, 12) +
    CO(4, HX - 40, HY, 400, 214, 380, "Two grooved cedar slats, glued", 6.6, "", true) + CO(5, HX + 15, HY - 54, 470, 160, 450, "Lacquer paint", 7.4, "", true) +
    PT(40, 316, "No metal lead anywhere: the 'lead' is graphite + clay.", `font-size="17" font-weight="700" ${IN(8.1, "up")}`) },

  { d: 8.5, cap: "Graphite is like a deck of cards: its carbon sheets slide apart. Drag the tip and a few thin layers stay on the paper.", svg: PAPER("FIG. 2 · WHY IT LEAVES A LINE", NO) + WOOD + HEXPAT +
    PT(40, 52, "Graphite: carbon sheets stacked like a deck of cards", `font-size="20" font-weight="700" ${IN(.2, "up")}`) +
    `<g ${IN(.5, "fade", 'data-d=".6"')}>${stack}</g>
    <path id="pcsl" d="M110 100H160" fill="none"/><g data-move="#pcsl" data-period="1.2" data-from="1.8" data-once ${IN(.5, "fade", 'data-d=".6"')}><g transform="${SK}">${sheet}</g></g>
    <g ${IN(3, "fade")}><path d="M300 98H330M322 93L330 98L322 103" fill="none" stroke="${ORG}" stroke-width="2.5"/></g>` +
    PT(116, 88, "sheets slide apart easily", `font-size="16" fill="${ORG}" font-weight="700" ${IN(2.6, "up")}`) +
    `<text x="40" y="228" fill="${INKP}" ${MONO} font-size="11" ${IN(1)}>each sheet: carbon atoms in a hexagon mesh</text>
    <g ${IN(2.4, "fade")}><rect x="340" y="244" width="270" height="20" fill="#fff" stroke="${INKP}" stroke-width="1.5"/>
      <path d="M346 252C380 249 420 256 460 251S540 255 604 251M346 259C400 256 440 262 500 258S570 261 604 258" fill="none" stroke="#b9b3a5" stroke-width=".8"/>
      <text x="604" y="278" text-anchor="end" fill="${INKP}" ${MONO} font-size="11">paper fibres</text></g>` + flakes +
    `<path id="pcmv" d="M${X0} 246H${X1}" fill="none"/><g data-move="#pcmv" data-period="${PER}" data-from="${T0}" data-once ${IN(2.6, "fade")}>${tip}</g>` +
    PT(475, 302, "Your line = layers left on the paper", `text-anchor="middle" font-size="17" font-weight="700" ${IN(6.3, "up")}`) },

  { d: 6, cap: "Sharpening shaves the wood and crumbles the core. An eraser grabs those graphite flakes off the paper fibres.", svg: PLATE(P + "pencil-2.jpg", "1.08 1 12 -6",
    CO(1, 248, 147, 230, 60, 210, "Graphite + clay tip", 1) + CO(2, 300, 186, 330, 252, 360, "Wood shavings", 2.4)) },

  { d: 8, cap: "More clay makes a harder, lighter pencil (H). More graphite makes a softer, darker one (B). A #2 pencil is HB.", svg: PAPER("FIG. 3 · HARDNESS SCALE", NO) +
    PT(40, 50, "More clay: harder, lighter. More graphite: softer, darker.", `font-size="19" font-weight="700" ${IN(.2, "up")}`) +
    `<g ${IN(.6)}><rect x="40" y="64" width="14" height="14" fill="url(#hCeram)" stroke="${INKP}"/><text x="60" y="76" fill="${INKP}" ${MONO} font-size="11">clay</text>
      <rect x="110" y="64" width="14" height="14" fill="${GR}" stroke="${INKP}"/><text x="130" y="76" fill="${INKP}" ${MONO} font-size="11">graphite</text>
      <text x="610" y="76" text-anchor="end" fill="${INKP}" ${MONO} font-size="11">mix drawn for illustration</text></g>` +
    `<g ${IN(.8)} fill="${INKP}" ${MONO} font-size="14" text-anchor="middle"><text x="${(GX(0) + GX(1)) / 2}" y="210">…</text><text x="${(GX(3) + GX(4)) / 2}" y="210">…</text></g>` + cols +
    `<path d="M74 266H566M82 261L74 266L82 271M558 261L566 266L558 271" fill="none" stroke="${BLUE}" stroke-width="1.2" ${IN(.8, "draw", 'data-d=".5"')}/>
    <g ${IN(1)} fill="${BLUE}" ${MONO} font-size="11"><text x="74" y="284">HARDER · LIGHTER</text><text x="566" y="284" text-anchor="end">SOFTER · DARKER</text></g>
    <path id="pchs" d="M${GX(0)} 264H${GX(4)}" fill="none"/><path d="M-7 -12H7L0 0Z" fill="${ORG}" data-move="#pchs" data-period="4" data-from="1.4" data-once ${IN(1.2)}/>
    <rect x="${GX(2) - 40}" y="88" width="80" height="158" fill="none" stroke="${ORG}" stroke-width="2" ${IN(5.8, "draw", 'data-d=".6"')}/>` +
    PT(GX(2), 310, "HB = the standard #2 pencil", `text-anchor="middle" font-size="17" font-weight="700" fill="${ORG}" ${IN(6.2, "up")}`) },

  { d: 5.5, cap: "No ink means nothing to dry out, leak or smudge in the rain, so pencils still work on building sites.", svg: PLATE(P + "pencil-3.jpg", "1 1.08 14 0",
    CO(1, 84, 192, 130, 140, 150, "Graphite tip: no ink needed", 1)) + LT("Wooden pencils", "graphite · clay · cedar · zero lead", 2.2) }
  ] }; });
