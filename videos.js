/* Materials Explorer: documentary-style explainer films. By NanPan.
   A film is a list of scenes {d: seconds, cap: subtitle, svg: markup in a 640x360 frame}.
   The player adds an ident (catalogue number + ruler) before and an end slate (photo credits) after.
   Animation is driven by data attributes:
     data-in / data-fx (fade|up|left|right|grow|draw|wipe) / data-d   entry time, effect, duration
     data-out      fade out at this time
     data-blink    gentle pulse period
     data-move="#path" data-period data-off data-from data-once   travel along a path (shape drawn around 0,0)
     data-kb="s0 s1 dx dy"   Ken Burns: scale s0->s1 and drift dx,dy across the whole scene
*/
(() => {
const clamp = v => v < 0 ? 0 : v > 1 ? 1 : v;
const ease = p => 1 - (1 - p) ** 3;
const sine = p => -(Math.cos(Math.PI * p) - 1) / 2;
const INK = "#16181b", PAPER_C = "#f3f0e8", ORG = "#ff7a3d", BLUE = "#1f4e8c", INKP = "#1b1c1e";
const COND = `font-family="IBM Plex Sans Condensed, Arial Narrow, sans-serif"`, MONO = `font-family="IBM Plex Mono, monospace"`;
const IN = (t, fx = "fade", more = "") => `data-in="${t}" data-fx="${fx}" ${more}`;
const xml = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

/* ---------- building blocks ---------- */
const PLATE = (src, kb, inner = "") => `<rect width="640" height="360" fill="${INK}"/><g data-kb="${kb}"><image href="${src}" width="640" height="360" preserveAspectRatio="xMidYMid slice"/>${inner}</g>
  <rect width="640" height="360" fill="url(#vig)" pointer-events="none"/>`;
const DEFS = `<defs><radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
  <pattern id="grid16" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0V16" fill="none" stroke="#e2dccd" stroke-width="1"/></pattern>
  <pattern id="hMetal" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V7" stroke="${INKP}" stroke-width="1"/></pattern>
  <pattern id="hCeram" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V8M0 0H8" stroke="${INKP}" stroke-width=".8"/></pattern>
  <pattern id="hPlast" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><path d="M0 0V10" stroke="${INKP}" stroke-width=".9"/><path d="M5 0V10" stroke="${INKP}" stroke-width=".6" stroke-dasharray="2 2"/></pattern>
  <pattern id="hGlass" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V12" stroke="${BLUE}" stroke-width=".7"/></pattern></defs>`;
const PAPER = (fig, no) => `<rect width="640" height="360" fill="${PAPER_C}"/><rect width="640" height="360" fill="url(#grid16)"/>
  <g ${MONO} font-size="10" fill="${INKP}">${(() => { const tb = `${fig} · NOT TO SCALE · ${no}`, w = Math.round(tb.length * 6.05 + 16); return `<rect x="${624 - w}" y="326" width="${w}" height="22" fill="${PAPER_C}" stroke="${INKP}"/><text x="${632 - w}" y="341">${xml(tb)}</text>`; })()}</g>`;
const PT = (x, y, s, a = "") => `<text x="${x}" y="${y}" ${a} ${/\bfill=/.test(a) ? "" : `fill="${INKP}"`} ${COND}>${xml(s)}</text>`; /* a fill in attrs wins */
const W = (s, px) => Math.round(s.length * px + 18);
/* lower third: name + datasheet line */
const LT = (name, sub, t = .8, out = "") => { const w = Math.max(W(name.toUpperCase(), 11.2), W(sub, 7.1));
  return `<g ${IN(t, "wipe", `data-d=".4" ${out ? `data-out="${out}"` : ""}`)} data-sfx="draw"><rect x="32" y="282" width="3" height="46" fill="${ORG}"/><rect x="35" y="282" width="${w}" height="46" fill="${INK}" opacity=".88"/>
  <text x="47" y="303" fill="#fff" ${COND} font-weight="700" font-size="19" letter-spacing=".04em">${xml(name.toUpperCase())}</text><text x="47" y="320" fill="#c9ced3" ${MONO} font-size="11.5">${xml(sub)}</text></g>`; };
/* numbered callout: marker at (x,y), elbow to (ex,ey), then horizontal to lx, label chip beyond lx */
const CO = (n, x, y, ex, ey, lx, label, t, out = "", paper = false) => {
  const left = lx < ex, w = W(label, 7.9);
  if (!left && lx + w + 4 > 628) lx = 628 - w - 4; if (left && lx - w - 4 < 12) lx = 12 + w + 4;
  const cx = left ? lx - w : lx, ang = Math.atan2(ey - y, ex - x);
  const sx = x + Math.cos(ang) * 11, sy = y + Math.sin(ang) * 11, o = out ? `data-out="${out}"` : "";
  return `<g ${IN(t, "grow", `data-d=".3" ${o}`)} data-sfx="marker"><circle cx="${x}" cy="${y}" r="11" fill="${INK}" fill-opacity=".6" stroke="${ORG}" stroke-width="2"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" fill="#fff" ${MONO} font-size="12.5">${n}</text></g>
  <path d="M${sx.toFixed(1)} ${sy.toFixed(1)}L${ex} ${ey}H${lx}" fill="none" stroke="${paper ? INKP : "#fff"}" stroke-width="1.5" ${IN(t + .2, "draw", `data-d=".4" ${o}`)}/>
  <g ${IN(t + .55, "fade", `data-d=".25" ${o}`)}><circle cx="${lx}" cy="${ey}" r="2.5" fill="${paper ? INKP : "#fff"}"/><rect x="${cx + (left ? -4 : 4)}" y="${ey - 13}" width="${w}" height="26" fill="${INK}"/><text x="${cx + (left ? 5 : 13)}" y="${ey + 5}" fill="#fff" ${COND} font-size="15.5">${xml(label)}</text></g>`; };
const CHAP = (n, title) => `<rect width="640" height="360" fill="${INK}"/><text x="48" y="150" fill="${ORG}" ${MONO} font-size="14" ${IN(.1)}>${n}</text>
  <text x="48" y="194" fill="#fff" ${COND} font-weight="700" font-size="38" ${IN(.25, "up")} data-sfx="chapter">${xml(title)}</text><path d="M48 214H592" stroke="#5a6168" stroke-width="1" ${IN(.4, "draw", 'data-d=".5"')}/>`;
const flash = (x, y, t, r = 16) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${ORG}" opacity=".55" ${IN(t, "grow", `data-d=".2" data-out="${t + .5}"`)} data-sfx="flash"/>`;
const dots = (path, n, per, col, r = 4.5, extra = "") => Array.from({ length: n }, (_, i) => `<circle r="${r}" fill="${col}" data-move="${path}" data-period="${per}" data-off="${(i / n).toFixed(3)}" ${extra}/>`).join("");
const cubes = (x0, y0, cols, rows, s) => { let o = ""; const h = .866 * s; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const cx = x0 + c * 2 * h + (r % 2) * h, cy = y0 + r * 1.5 * s;
  o += `<path d="M${cx} ${cy - s}L${cx + h} ${cy - s / 2}L${cx} ${cy}L${cx - h} ${cy - s / 2}Z" fill="#ff8a70"/><path d="M${cx - h} ${cy - s / 2}L${cx} ${cy}L${cx} ${cy + s}L${cx - h} ${cy + s / 2}Z" fill="#c8301f"/><path d="M${cx} ${cy}L${cx + h} ${cy - s / 2}L${cx + h} ${cy + s / 2}L${cx} ${cy + s}Z" fill="#7d150d"/>`; } return o; };

/* ---------- the films ---------- */
const V = {};
const P = "img/v/";

V.resistor = { title: "How a resistor works", poster: 4.5, scenes: [
 { d: 6.5, cap: "A resistor is a tiny part that holds back electric current. This one has a carbon film inside.", svg: PLATE(P + "resistor-1.jpg", "1 1.1 -30 18",
   CO(1, 360, 84, 400, 30, 450, "Colour bands give the value", 1.6) + CO(2, 529, 236, 470, 290, 400, "Tin-coated copper lead", 3.2)) + LT("Resistor", "EL-14 · film on a ceramic rod", .5, "5.6") },
 { d: 6, cap: "Without one, too much current would flow through this LED and burn it out.", svg: PLATE(P + "resistor-2.jpg", "1.06 1 12 -6",
   CO(1, 178, 192, 250, 262, 330, "LED: needs a resistor in its path", 1)) },
 { d: 1.8, cap: "Inside the resistor.", svg: CHAP("01", "Inside the resistor") },
 { d: 9, cap: "Cut it in half: a lacquer coat, a resistive film thinner than a hair, a ceramic core and metal end caps.", svg: PAPER("FIG. 1 · SECTION A–A", "EL-14") +
   `<path d="M40 170H134M506 170H600" stroke="${INKP}" stroke-width="4" ${IN(.2, "draw", 'data-d=".6"')}/>
   <path d="M190 120H450A50 50 0 0 1 450 220H190A50 50 0 0 1 190 120Z" fill="none" stroke="${INKP}" stroke-width="1.5" ${IN(.3, "draw", 'data-d="1"')}/>
   <g ${IN(1.3, "wipe", 'data-d="1.6"')}>
     <path d="M190 120H450A50 50 0 0 1 450 220H190A50 50 0 0 1 190 120Z" fill="url(#hPlast)" stroke="${INKP}" stroke-width="1.5"/>
     <rect x="160" y="130" width="320" height="80" rx="4" fill="${INKP}"/>
     <rect x="160" y="136" width="320" height="68" fill="${PAPER_C}"/><rect x="160" y="136" width="320" height="68" fill="url(#hCeram)" stroke="${INKP}"/>
     <rect x="134" y="112" width="34" height="116" rx="3" fill="${PAPER_C}"/><rect x="134" y="112" width="34" height="116" rx="3" fill="url(#hMetal)" stroke="${INKP}" stroke-width="1.5"/>
     <rect x="472" y="112" width="34" height="116" rx="3" fill="${PAPER_C}"/><rect x="472" y="112" width="34" height="116" rx="3" fill="url(#hMetal)" stroke="${INKP}" stroke-width="1.5"/></g>
   <path id="sec" d="M130 100H510" fill="none"/><path d="M0 0V140" stroke="${BLUE}" stroke-width="1.5" stroke-dasharray="6 4" data-move="#sec" data-period="1.6" data-from="1.3" data-once data-in="1.3" data-out="3"/>
   <g ${IN(3, "fade")}><path d="M140 252H500M140 246V258M500 246V258" stroke="${BLUE}" stroke-width="1"/><text x="320" y="246" text-anchor="middle" fill="${BLUE}" ${MONO} font-size="11">≈ 6 mm</text></g>` +
   CO(1, 300, 125, 260, 70, 200, "Lacquer coat", 3.4, "7.4", true) + CO(2, 380, 208, 420, 284, 470, "Resistive film", 4.4, "", true) + CO(3, 250, 170, 200, 284, 160, "Ceramic core", 5.4, "", true) + CO(4, 489, 140, 452, 70, 420, "Metal end cap", 7.5, "", true) },
 { d: 8, cap: "A laser cuts a spiral groove through the film. The current has to wind around it, and the longer path sets the exact value.", svg: PAPER("FIG. 2 · LASER TRIMMING", "EL-14") +
   `<path id="lz" d="M150 70H490" fill="none"/><rect x="120" y="140" width="400" height="70" rx="6" fill="#d9dcdf" stroke="${INKP}" stroke-width="1.5"/>` +
   Array.from({ length: 22 }, (_, i) => { const x = 146 + i * 16; return `<path d="M${x} 141L${x + 14} 209" stroke="${INKP}" stroke-width="2" ${IN((.5 + i * .17).toFixed(2), "fade", 'data-d=".15"')}/>`; }).join("") +
   `<g data-move="#lz" data-period="3.8" data-from=".4" data-once data-in=".3" data-out="4.4" data-sfx="laser"><rect x="-15" y="-42" width="30" height="26" fill="${INKP}"/><path d="M0-16V70" stroke="${ORG}" stroke-width="2.5"/></g>` +
   `<path id="zz" d="M120 175${Array.from({ length: 23 }, (_, i) => `L${138 + i * 16} ${i % 2 ? 150 : 200}`).join("")}L520 175" fill="none" stroke="${ORG}" stroke-width="1.5" stroke-dasharray="3 4" ${IN(4.5)}/>` + dots("#zz", 7, 5, ORG, 4.5, 'data-in="4.6" data-sfx="hum" data-sfx-d="3"') +
   CO(1, 230, 70, 200, 40, 160, "Laser cuts a spiral", .9, "4.4", true) + CO(2, 410, 205, 440, 270, 480, "Current takes the long way", 5, "", true) },
 { d: 6.5, cap: "Phones use chip resistors smaller than a grain of rice: a ceramic base, a printed film and nickel-and-tin ends.", svg: PLATE(P + "resistor-3.jpg", "1 1.12 -20 10",
   CO(1, 312, 168, 352, 228, 420, "Chip resistor, about 1 mm long", 1.2)) + LT("Chip resistor", "alumina · ruthenium oxide · glass · Ni + Sn", 2.6) },
 { d: 7, cap: "Think of a narrow section of pipe: the squeeze limits how much water gets through.", svg: PAPER("FIG. 3 · WATER ANALOGY", "EL-14") +
   `<path d="M40 128H228L272 164H368L412 128H600V232H412L368 196H272L228 232H40Z" fill="${BLUE}" opacity=".16"/><path d="M40 128H228L272 164H368L412 128H600M40 232H228L272 196H368L412 232H600" fill="none" stroke="${INKP}" stroke-width="2"/>
   <path id="pa" d="M40 180H262" fill="none"/><path id="pb" d="M262 180H378" fill="none"/><path id="pc" d="M378 180H600" fill="none"/><path id="pa2" d="M40 150H228" fill="none"/><path id="pa3" d="M40 210H228" fill="none"/><path id="pc2" d="M412 150H600" fill="none"/><path id="pc3" d="M412 210H600" fill="none"/>` +
   dots("#pa", 5, 2.4, BLUE, 5) + dots("#pa2", 5, 2.4, BLUE, 5) + dots("#pa3", 5, 2.4, BLUE, 5) + dots("#pb", 4, 3.2, BLUE, 5) + dots("#pc", 3, 2.4, BLUE, 5) + dots("#pc2", 2, 2.4, BLUE, 5) + dots("#pc3", 2, 2.4, BLUE, 5) +
   PT(134, 100, "Wire = wide pipe", `text-anchor="middle" font-size="18" ${IN(.5, "up")}`) + PT(320, 262, "Resistor = the squeeze", `text-anchor="middle" font-size="18" font-weight="700" ${IN(1.5, "up")}`) +
   PT(506, 100, "Voltage = water pressure", `text-anchor="middle" font-size="18" ${IN(2.7, "up")}`) + PT(134, 286, "Current = how much flows", `text-anchor="middle" font-size="18" ${IN(3.8, "up")}`) }
]};

V.reflector = { title: "How a reflector works", poster: 4, scenes: [
 { d: 6.5, cap: "No battery, no bulb, yet it lights up in your headlights.", svg: PLATE(P + "reflector-2.jpg", "1 1.1 24 -6",
   CO(1, 214, 205, 260, 92, 320, "Moulded red acrylic", 1.6)) + LT("Bike reflector", "EC-20 · acrylic (PMMA) · no power", .5) },
 { d: 1.8, cap: "Why it shines back.", svg: CHAP("01", "Why it shines back") },
 { d: 8, cap: "A flat mirror bounces light away at an angle. A corner sends it straight back to where it came from.", svg: PAPER("FIG. 1 · MIRROR VS CORNER", "EC-20") +
   `<path d="M310 60V300" stroke="${INKP}" stroke-dasharray="4 5"/>` + PT(150, 66, "Flat mirror", `text-anchor="middle" font-size="19" font-weight="700"`) + PT(470, 66, "Corner", `text-anchor="middle" font-size="19" font-weight="700"`) +
   `<path d="M160 90L220 250" stroke="${INKP}" stroke-width="4"/>
   <path d="M30 170H190L77 269" fill="none" stroke="${ORG}" stroke-width="3" stroke-linejoin="round" ${IN(.6, "draw", 'data-d="1.6"')}/>` + flash(190, 170, 1.5) +
   `<g ${IN(2.3, "grow")}><path d="M58 284l16 16M74 284l-16 16" stroke="${ORG}" stroke-width="4"/></g>` + PT(96, 300, "misses", `font-size="16" ${IN(2.4)}`) +
   `<path d="M480 100L560 180L480 260" fill="none" stroke="${INKP}" stroke-width="4" stroke-linejoin="miter"/>
   <path d="M330 140H520V220H330" fill="none" stroke="${ORG}" stroke-width="3" stroke-linejoin="round" ${IN(3.2, "draw", 'data-d="2.2"')}/>` + flash(520, 140, 3.95) + flash(520, 220, 4.35) +
   PT(400, 274, "comes straight back", `text-anchor="middle" font-size="16" ${IN(5.4, "up")}`) },
 { d: 7, cap: "Up close, the back of the reflector is covered in hundreds of tiny corner-shaped prisms.", svg: PLATE(P + "reflector-1.jpg", "1 1.08 10 0") +
   `<defs><clipPath id="mag"><circle cx="500" cy="176" r="96"/></clipPath></defs><path d="M352 176H404" stroke="#fff" stroke-width="1.5" ${IN(1, "draw", 'data-d=".4"')}/>
   <g ${IN(1.3, "grow", 'data-d=".5"')}><circle cx="500" cy="176" r="98" fill="#2a0c08"/><g clip-path="url(#mag)">${cubes(400, 70, 9, 9, 15)}</g><circle cx="500" cy="176" r="97" fill="none" stroke="#fff" stroke-width="2"/></g>` +
   CO(1, 446, 222, 420, 300, 360, "Corner-cube prisms", 2.6) },
 { d: 7.5, cap: "Inside one prism the light bounces off the walls and leaves heading back the way it came.", svg: PAPER("FIG. 2 · ONE PRISM, DRAWN FLAT", "EC-20") +
   `<path d="M340 80L440 180L340 280Z" fill="url(#hGlass)" stroke="${INKP}" stroke-width="2"/>
   <path d="M40 130H390V230H40" fill="none" stroke="${ORG}" stroke-width="3" stroke-linejoin="round" ${IN(.6, "draw", 'data-d="3.4"')}/>` + flash(390, 130, 2.1) + flash(390, 230, 2.55) +
   (CO(1, 390, 130, 470, 90, 500, "Bounce 1", 2.2, "", true) + CO(2, 390, 230, 470, 270, 500, "Bounce 2", 2.7, "", true)).replaceAll(' data-sfx="marker"', "") +
   PT(160, 118, "light in", `text-anchor="middle" font-size="17" ${IN(.7, "up")}`) + PT(160, 258, "light back out", `text-anchor="middle" font-size="17" ${IN(4, "up")}`) +
   `<text x="40" y="312" fill="${INKP}" ${MONO} font-size="11" ${IN(4.8)}>A real prism has 3 walls at right angles, so it works from any angle.</text>` },
 { d: 6.5, cap: "Road markings use the same trick: tiny glass beads in the paint send headlight beams back to the driver.", svg: PLATE(P + "reflector-3.jpg", "1.1 1 -16 8",
   CO(1, 332, 140, 260, 250, 180, "Glass beads in the paint", 1.2)) + LT("Road markings", "glass beads · same idea, round shape", 2.4) },
 { d: 7, cap: "Apollo astronauts left corner-cube reflectors on the Moon. Scientists still bounce lasers off them.", svg: PAPER("FIG. 3 · LUNAR LASER RANGING", "EC-20") +
   `<circle cx="110" cy="250" r="80" fill="${PAPER_C}" stroke="${INKP}" stroke-width="2"/><circle cx="110" cy="250" r="80" fill="url(#hGlass)"/><circle cx="540" cy="92" r="46" fill="${PAPER_C}" stroke="${INKP}" stroke-width="2"/>
   <rect x="508" y="108" width="20" height="12" fill="${INKP}"/><path id="lb" d="M512 112L168 212" fill="none"/>
   <path d="M168 212L512 112" stroke="${ORG}" stroke-width="2.5" ${IN(.7, "draw", 'data-d="1.1"')}/>` + dots("#lb", 3, 1.6, ORG, 5, 'data-in="2"') +
   PT(110, 256, "Earth", `text-anchor="middle" font-size="19" font-weight="700"`) + PT(540, 162, "Moon", `text-anchor="middle" font-size="19" font-weight="700"`) +
   CO(1, 518, 114, 470, 40, 420, "Reflector panel left by Apollo", 1.6, "", true) +
   PT(390, 262, "The echo's travel time gives the distance", `text-anchor="middle" font-size="17" ${IN(3.4, "up")}`) }
]};

/* ---------- ident and end slate ---------- */
function ident(v, no) {
  const chars = [...no].map((c, i) => `<text x="${48 + i * 10.8}" y="132" fill="${ORG}" ${MONO} font-size="18" ${IN((.15 + i * .06).toFixed(2), "fade", 'data-d=".05"')} data-sfx="type">${xml(c)}</text>`).join("");
  let ticks = ""; for (let x = 48; x <= 592; x += 8) ticks += `M${x} 196V${(x - 48) % 40 ? 191 : 186}`;
  return { d: 2.4, cap: v.title, svg: `<rect width="640" height="360" fill="${INK}"/>${chars}
    <text x="48" y="172" fill="#fff" ${COND} font-weight="700" font-size="32" ${IN(.6, "up")}>${xml(v.title)}</text>
    <path d="M48 196H592" stroke="#c9ced3" stroke-width="1" ${IN(.5, "draw", 'data-d=".7"')}/><path d="${ticks}" stroke="#c9ced3" stroke-width="1" ${IN(.8, "fade", 'data-d=".4"')}/>
    <g ${IN(1.1, "wipe", 'data-d=".4"')}><rect x="48" y="214" width="30" height="12" fill="#e3d2b0"/><rect x="52" y="214" width="4" height="12" fill="#7a4a1c"/><rect x="59" y="214" width="4" height="12" fill="#c0392b"/><rect x="66" y="214" width="4" height="12" fill="#e67e22"/><rect x="73" y="214" width="3" height="12" fill="#c9a43a"/>
    <text x="88" y="224.5" fill="#c9ced3" ${COND} font-weight="700" font-size="13" letter-spacing=".14em">MATERIALS EXPLORER</text></g>` };
}
function slate(v, credits, bed) {
  const list = credits.filter(c => /img\/v\//.test(c.file)).slice(0, 5), m = credits.find(c => c.file === bed);
  return { d: 3.2, cap: "Photo credits", svg: `<rect width="640" height="360" fill="${INK}"/><text x="48" y="74" fill="${ORG}" ${MONO} font-size="12" ${IN(.1)}>PHOTOS</text>
    ${list.map((c, i) => `<text x="48" y="${100 + i * 20}" fill="#c9ced3" ${MONO} font-size="11" ${IN((.2 + i * .08).toFixed(2))}>${xml(((c.creator || "Unknown") + " / " + (c.license || "")).slice(0, 80))}</text>`).join("")}
    ${m ? `<text x="48" y="232" fill="${ORG}" ${MONO} font-size="12" ${IN(.5)}>MUSIC</text><text x="48" y="254" fill="#c9ced3" ${MONO} font-size="11" ${IN(.6)}>${xml(((m.title || "") + " / " + (m.creator || "") + " / " + (m.license || "")).slice(0, 84))}</text>` : ""}
    <path d="M48 286H592" stroke="#5a6168" ${IN(.3, "draw", 'data-d=".6"')}/><text x="48" y="312" fill="#fff" ${COND} font-weight="700" font-size="18" ${IN(.6)}>Materials Explorer · NanPan</text>` };
}

/* ---------- sound ----------
   Effects fire from elements carrying data-sfx="name" (at their data-in time; data-sfx-d = seconds for loops like hum).
   Files: audio/sfx/<name>.mp3 and audio/music/bed-<n>.mp3. Any missing file just stays silent. */
const SND = (() => {
  let ctx = null, master, sfxG, musG, uiG, muted = false, mus = null, token = 0;
  const buf = {}, loading = {};
  try { muted = localStorage.getItem("mx-muted") === "1"; } catch (e) { /* storage may be blocked */ }
  const path = n => `audio/sfx/${n}.mp3`;
  function init() {
    if (ctx) { if (ctx.state === "suspended") ctx.resume(); return true; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
    try { ctx = new AC(); } catch (e) { return false; }
    master = ctx.createGain(); master.gain.value = muted ? 0 : 1; master.connect(ctx.destination);
    sfxG = ctx.createGain(); sfxG.gain.value = .5; sfxG.connect(master);
    musG = ctx.createGain(); musG.gain.value = .32; musG.connect(master);
    uiG = ctx.createGain(); uiG.gain.value = .28; uiG.connect(master);
    return true;
  }
  function load(p) {
    if (!ctx) return Promise.resolve(null);
    if (!loading[p]) loading[p] = fetch(p).then(r => r.ok ? r.arrayBuffer() : Promise.reject(r.status))
      .then(a => new Promise((res, rej) => ctx.decodeAudioData(a, res, rej))).then(b => (buf[p] = b)).catch(() => null);
    return loading[p];
  }
  function fx(name, dur, bus) {
    if (!ctx || muted) return; const b = buf[path(name)]; if (!b) { load(path(name)); return; }
    const s = ctx.createBufferSource(), g = ctx.createGain(), now = ctx.currentTime; s.buffer = b; s.connect(g); g.connect(bus || sfxG);
    if (dur) { s.loop = true; g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(1, now + .15); g.gain.setValueAtTime(1, now + Math.max(.2, dur - .3)); g.gain.linearRampToValueAtTime(0, now + dur); s.start(); s.stop(now + dur + .05); }
    else s.start();
  }
  function stopMusic(f = .4) {
    token++; if (!mus || !ctx) return; const { s, g } = mus, now = ctx.currentTime; mus = null;
    g.gain.cancelScheduledValues(now); g.gain.setValueAtTime(g.gain.value, now); g.gain.linearRampToValueAtTime(0, now + f); s.stop(now + f + .05);
  }
  function music(p, offset) {
    stopMusic(.2); if (!ctx) return; const my = ++token;
    load(p).then(b => { if (!b || my !== token) return;
      const s = ctx.createBufferSource(), g = ctx.createGain(), now = ctx.currentTime; s.buffer = b; s.loop = true;
      g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(1, now + .8); s.connect(g); g.connect(musG); s.start(0, offset % b.duration); mus = { s, g }; });
  }
  function setMuted(m) {
    muted = !!m; try { localStorage.setItem("mx-muted", muted ? "1" : "0"); } catch (e) { /* ignore */ }
    if (ctx) master.gain.setTargetAtTime(muted ? 0 : 1, ctx.currentTime, .03);
    document.dispatchEvent(new CustomEvent("mx-mute", { detail: muted }));
  }
  const preload = names => names.forEach(n => load(path(n)));
  return { init, preload, fx, music, stopMusic, setMuted, isMuted: () => muted, ui: n => { if (init()) fx(n, 0, uiG); } };
})();
const FILM_SFX = ["wipe", "marker", "draw", "type", "laser", "flash", "hum", "chapter"];
const bedFor = id => `audio/music/bed-${[...id].reduce((a, c) => a + c.charCodeAt(0), 0) % 3 + 1}.mp3`;

/* ---------- player ---------- */
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const SPK = on => `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/>${on ? '<path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' : '<path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'}</svg>`;
const ICON = { play: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" fill="currentColor"/></svg>', pause: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z" fill="currentColor"/></svg>', again: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 5a7 7 0 1 1-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M12 1.5v7l-4.5-3.5z" fill="currentColor"/></svg>' };
const fmt = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;
const WIPE = `<path id="wp" d="M0 0H644" fill="none"/><rect x="-2" width="3" height="360" fill="${ORG}" data-move="#wp" data-period=".4" data-once data-out=".42" data-sfx="wipe"/>`;
const length = id => V[id] ? V[id].scenes.reduce((s, x) => s + x.d, 0) + 2.4 + 3.2 : 0;

function mount(box, id, opts = {}) {
  const v = V[id]; if (!v || !box) return;
  const bed = bedFor(id), scenes = [ident(v, opts.no || ""), ...v.scenes, slate(v, opts.credits || [], bed)];
  const total = scenes.reduce((s, x) => s + x.d, 0), starts = scenes.map((_, i) => scenes.slice(0, i).reduce((s, x) => s + x.d, 0));
  let t = Math.min(2.4 + (v.poster || 2), total), playing = false, last = 0, si = -1, els = [], started = false, evs = [], prevLt = 0, skip = true;
  box.innerHTML = `<div class="vid"><div class="stage"><svg viewBox="0 0 640 360" role="img" aria-label="Film: ${xml(v.title)}"></svg>
    <button class="bigplay" type="button" aria-label="Play film: ${xml(v.title)}">${ICON.play}<span>Watch the film · ${fmt(total)}</span></button></div>
    <p class="vcap" aria-live="polite"></p>
    <div class="vctl"><button class="vpp" type="button" aria-label="Play">${ICON.play}</button>
    <div class="vch">${scenes.map((s, i) => `<button type="button" data-i="${i}" style="flex:${s.d}" aria-label="Scene ${i + 1} of ${scenes.length}"><i></i></button>`).join("")}</div>
    <span class="vtime"></span><button class="vmute" type="button" aria-label="Sound" aria-pressed="${!SND.isMuted()}">${SPK(!SND.isMuted())}</button></div></div>`;
  const svg = box.querySelector("svg"), cap = box.querySelector(".vcap"), pp = box.querySelector(".vpp"), big = box.querySelector(".bigplay"), time = box.querySelector(".vtime"), chs = [...box.querySelectorAll(".vch button")], mute = box.querySelector(".vmute");
  function setScene(i) {
    si = i; svg.innerHTML = DEFS + scenes[i].svg + (i ? WIPE : ""); cap.textContent = scenes[i].cap; prevLt = -.001;
    const seen = new Set(); evs = [...svg.querySelectorAll("[data-sfx]")].map(el => ({ t: +(el.dataset.in || 0), n: el.dataset.sfx, d: +(el.dataset.sfxD || 0) }))
      .filter(e => { const k = e.n + "@" + e.t; if (seen.has(k)) return false; seen.add(k); return true; });
    els = [...svg.querySelectorAll("[data-in],[data-out],[data-move],[data-blink],[data-fx],[data-kb]")].map(el => {
      const d = el.dataset, o = { el, d, base: el.hasAttribute("opacity") ? +el.getAttribute("opacity") : 1, inT: +(d.in || 0), D: reduce ? .001 : +(d.d || .6), fx: d.fx || "fade" };
      if (d.move) { o.path = svg.querySelector(d.move); o.len = o.path ? o.path.getTotalLength() : 0; }
      else if (o.fx === "draw" && el.getTotalLength) o.len = el.getTotalLength();
      if (d.kb) { o.kb = d.kb.split(" ").map(Number); el.style.transformOrigin = "320px 180px"; }
      if (o.fx === "grow") { el.style.transformBox = "fill-box"; el.style.transformOrigin = "center"; }
      return o;
    });
  }
  function render() {
    let i = 0; while (i < starts.length - 1 && t >= starts[i + 1]) i++;
    if (i !== si) setScene(i);
    const lt = t - starts[i], sd = scenes[i].d;
    if (skip) { prevLt = lt; skip = false; }
    if (playing) for (const e of evs) if (e.t > prevLt && e.t <= lt) SND.fx(e.n, e.d);
    prevLt = lt;
    for (const o of els) {
      const { el, d, inT, D, fx } = o;
      if (o.kb) { const [s0, s1, dx, dy] = o.kb, p = reduce ? 0 : sine(clamp(lt / sd)); el.style.transform = `translate(${dx * p}px,${dy * p}px) scale(${s0 + (s1 - s0) * p})`; if (!d.in) continue; }
      const p = lt < inT ? 0 : clamp((lt - inT) / D);
      let op = fx === "draw" || fx === "wipe" ? (lt >= inT ? 1 : 0) : ease(p);
      if (d.out != null) op *= 1 - clamp((lt - +d.out) / .3);
      if (d.blink && !reduce) op *= .65 + .35 * Math.sin(lt * Math.PI * 2 / +d.blink);
      el.style.opacity = op * o.base;
      if (d.move) {
        if (!o.path) continue;
        const per = +(d.period || 3), from = +(d.from || 0);
        const f = d.once != null ? clamp((lt - from) / per) : ((((lt - from) / per + +(d.off || 0)) % 1) + 1) % 1;
        const pt = o.path.getPointAtLength(f * o.len); el.style.transform = `translate(${pt.x}px,${pt.y}px)`;
      } else if (fx === "draw") { el.style.strokeDasharray = o.len; el.style.strokeDashoffset = o.len * (1 - ease(p)); }
      else if (fx === "wipe") el.style.clipPath = `inset(0 ${((1 - ease(p)) * 100).toFixed(2)}% 0 0)`;
      else if (fx !== "fade") { const k = 1 - ease(p);
        el.style.transform = fx === "up" ? `translate(0,${k * 18}px)` : fx === "grow" ? `scale(${.3 + .7 * ease(p)})` : fx === "left" ? `translate(${-k * 60}px,0)` : fx === "right" ? `translate(${k * 60}px,0)` : ""; }
    }
    time.textContent = `${fmt(t)} / ${fmt(total)}`;
    chs.forEach((c, j) => { c.querySelector("i").style.width = (j < i ? 100 : j > i ? 0 : clamp(lt / scenes[j].d) * 100) + "%"; c.toggleAttribute("aria-current", j === i); });
  }
  function loop(now) {
    if (!playing) return; if (!box.isConnected) { playing = false; SND.stopMusic(); return; }
    t += Math.min(.1, (now - last) / 1000); last = now;
    if (t >= total) { t = total - .001; stop(true); }
    render(); if (playing) requestAnimationFrame(loop);
  }
  function play() { if (!started) t = 0; started = true; playing = true; skip = true;
    if (SND.init()) { SND.preload(FILM_SFX); SND.music(bed, t); } last = performance.now(); big.hidden = true; pp.innerHTML = ICON.pause; pp.setAttribute("aria-label", "Pause"); requestAnimationFrame(loop); }
  function stop(ended) { playing = false; SND.stopMusic(ended ? 1.5 : .3); pp.innerHTML = ended ? ICON.again : ICON.play; pp.setAttribute("aria-label", ended ? "Replay" : "Play"); }
  pp.addEventListener("click", () => playing ? stop() : (t >= total - .01 ? (t = 0, play()) : play()));
  big.addEventListener("click", () => { play(); pp.focus({ preventScroll: true }); });
  chs.forEach((c, j) => c.addEventListener("click", () => { started = true; big.hidden = true; t = starts[j] + .001; skip = true; render(); if (!playing) play(); }));
  const syncMute = () => { const on = !SND.isMuted(); mute.innerHTML = SPK(on); mute.setAttribute("aria-pressed", on); mute.setAttribute("aria-label", on ? "Sound on: mute" : "Sound off: unmute"); };
  mute.addEventListener("click", () => { SND.init(); SND.setMuted(!SND.isMuted()); });
  document.addEventListener("mx-mute", () => { if (box.isConnected) syncMute(); }); syncMute();
  box._seek = s => { started = true; big.hidden = true; t = Math.max(0, Math.min(total - .001, s)); skip = true; render(); };
  render();
}
window.MXV = { sound: SND, title: id => V[id] ? V[id].title : "", has: id => Object.prototype.hasOwnProperty.call(V, id), mount, ids: () => Object.keys(V), length,
  /* films in films/<id>.js call MXV.define(id, kit => ({ title, poster, scenes })) */
  define: (id, make) => { V[id] = make(KIT); },
};
const KIT = { PLATE, PAPER, PT, LT, CO, CHAP, flash, dots, cubes, IN, xml, P, INK, PAPER_C, ORG, BLUE, INKP, COND, MONO };
})();
