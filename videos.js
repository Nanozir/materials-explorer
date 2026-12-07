/* Materials Explorer: animated explainer videos. By NanPan.
   Each video is a list of scenes {d: seconds, cap: caption, svg: markup in a 640x360 box}.
   Elements animate through data attributes:
     data-in="s"      start time in the scene (seconds)
     data-fx="fade|up|drop|grow|left|right|draw"  how it enters (draw = stroke draws on)
     data-d="s"       entry duration (default .6)
     data-out="s"     fades out at this time
     data-blink="s"   gentle pulse with this period
     data-move="#id"  travels along that path (drawn around 0,0); data-period, data-off (0-1), data-from, data-once
*/
(() => {
const clamp = v => v < 0 ? 0 : v > 1 ? 1 : v;
const ease = p => 1 - (1 - p) ** 3;
const back = p => { const c = 1.6; return 1 + (c + 1) * (p - 1) ** 3 + c * (p - 1) ** 2; };
const T = (x, y, s, a = "") => `<text x="${x}" y="${y}" ${a}>${s}</text>`;
const lines = (x, y, arr, a = "", gap = 23) => `<text x="${x}" y="${y}" ${a}>${arr.map((s, i) => `<tspan x="${x}" dy="${i ? gap : 0}"${i === 0 && arr.length > 1 ? ' font-weight="700"' : ""}>${s}</tspan>`).join("")}</text>`;
const IN = (t, fx = "fade", more = "") => `data-in="${t}" data-fx="${fx}" ${more}`;

/* ---------- shared drawings ---------- */
const BG = `<rect width="640" height="360" fill="#17191d"/>`;
const resistorBody = (x, y, w, h) => { // centred at x,y
  const l = x - w / 2, b = w / 6;
  return `<rect x="${l}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="#dcbf8f" stroke="#a88a5a" stroke-width="1.5"/>
  <rect x="${l + b * .8}" y="${y - h / 2}" width="${b * .45}" height="${h}" fill="#7a4a1c"/><rect x="${l + b * 1.9}" y="${y - h / 2}" width="${b * .45}" height="${h}" fill="#111"/>
  <rect x="${l + b * 2.8}" y="${y - h / 2}" width="${b * .45}" height="${h}" fill="#d52b1e"/><rect x="${l + b * 4.6}" y="${y - h / 2}" width="${b * .45}" height="${h}" fill="#c9a43a"/>
  <path d="M${l + h / 2} ${y - h / 2 + 4}H${l + w - h / 2}" stroke="#fff" stroke-opacity=".45" stroke-width="3"/>`;
};
const circuit = () => `<path id="loop" d="M120 90H520V270H120Z" fill="none" stroke="#8b939b" stroke-width="4"/>
  <rect x="96" y="158" width="48" height="44" fill="#17191d"/><path d="M94 168H146" stroke="#eef0f2" stroke-width="4"/><path d="M106 192H134" stroke="#eef0f2" stroke-width="9"/>
  ${T(62, 186, "Battery", 'text-anchor="middle" font-size="16" fill="#a3a9b0"')}
  <rect x="298" y="66" width="44" height="44" fill="#17191d"/><path d="M312 110V124M328 110V124" stroke="#8b939b" stroke-width="3"/>`;
const ledOn = `<path d="M304 108V84a16 16 0 0 1 32 0V108z" fill="#ff3b30"/><path d="M312 84a8 8 0 0 1 6-7" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>`;
const ledDead = `<path d="M304 108V84a16 16 0 0 1 32 0V108z" fill="#4a4d52"/>`;
const dots = (path, n, per, col = "#ffd166", r = 5, extra = "") => Array.from({length: n}, (_, i) => `<circle r="${r}" fill="${col}" data-move="${path}" data-period="${per}" data-off="${(i / n).toFixed(3)}" ${extra}/>`).join("");
const car = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 40V22Q2 12 14 10L44 6 70-12Q78-18 92-18H120Q132-18 140-8L156 10Q170 12 172 24V40Z" fill="#3d6fb8"/>
  <path d="M78-8 92-12H118Q126-12 132-4L142 8H72Z" fill="#a9c6ec" opacity=".85"/><circle cx="36" cy="42" r="16" fill="#111"/><circle cx="36" cy="42" r="7" fill="#8b939b"/><circle cx="132" cy="42" r="16" fill="#111"/><circle cx="132" cy="42" r="7" fill="#8b939b"/>
  <rect x="164" y="16" width="10" height="10" rx="3" fill="#fff6c9"/><circle cx="104" cy="2" r="5" fill="#f2c9a0"/></g>`;
const night = `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1428"/><stop offset="1" stop-color="#1d2230"/></linearGradient>
  <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff3b0" stop-opacity=".55"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></linearGradient>
  <radialGradient id="rglow"><stop offset="0" stop-color="#ff5a4a" stop-opacity=".9"/><stop offset="1" stop-color="#ff5a4a" stop-opacity="0"/></radialGradient></defs>
  <rect width="640" height="360" fill="url(#sky)"/>${[[60, 40], [180, 70], [300, 30], [420, 60], [560, 35], [610, 110], [250, 120], [90, 140]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#fff" opacity=".7"/>`).join("")}
  <rect y="290" width="640" height="70" fill="#2a2c31"/><path d="M0 328H640" stroke="#e9ecef" stroke-width="4" stroke-dasharray="30 26" opacity=".5"/>`;
const bike = `<g fill="none" stroke="#c3c8cd" stroke-width="4"><circle cx="480" cy="262" r="32"/><circle cx="586" cy="262" r="32"/><path d="M480 262 512 214H566L586 262M512 214 532 262H480M566 214 556 196H540M532 262 524 206"/></g>
  <rect x="452" y="214" width="12" height="18" rx="3" fill="#e3342a" stroke="#8e1a13"/>`;
const cube = (cx, cy, s, cols = ["#ff7a66", "#d7301f", "#8e1a13"], extra = "") => { const h = .866 * s;
  return `<g ${extra}><path d="M${cx} ${cy - s}L${cx + h} ${cy - s / 2}L${cx} ${cy}L${cx - h} ${cy - s / 2}Z" fill="${cols[0]}"/><path d="M${cx - h} ${cy - s / 2}L${cx} ${cy}L${cx} ${cy + s}L${cx - h} ${cy + s / 2}Z" fill="${cols[1]}"/><path d="M${cx} ${cy}L${cx + h} ${cy - s / 2}L${cx + h} ${cy + s / 2}L${cx} ${cy + s}Z" fill="${cols[2]}"/></g>`; };
const flash = (x, y, t, r = 22, col = "#fff6c9") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity=".9" ${IN(t, "grow", `data-d=".25" data-out="${t + .45}"`)}/>`;

/* ---------- the videos ---------- */
const V = {};

V.resistor = { title: "How a resistor works", poster: 2.2, scenes: [
 { d: 6, cap: "Too much current can destroy delicate parts, like this LED.", svg: BG + circuit() +
   `<g data-out="3.4">${ledOn}</g><circle cx="320" cy="92" r="46" fill="#ff3b30" opacity=".25" data-out="3.2" data-blink=".5"/>` +
   dots("#loop", 16, 1.3, "#ffd166", 5, 'data-out="3.5"') + ledDead.replace("<path", '<path data-in="3.4"') + flash(320, 90, 3.0, 60) +
   `<g ${IN(3.4, "grow", 'data-out="5"')}><circle cx="300" cy="62" r="16" fill="#8b939b"/><circle cx="322" cy="50" r="20" fill="#a3a9b0"/><circle cx="346" cy="64" r="14" fill="#8b939b"/></g>` +
   T(320, 210, "Too much current!", `font-size="26" font-weight="700" text-anchor="middle" fill="#ff8a7a" ${IN(3.8, "up")}`) },
 { d: 6, cap: "A resistor limits the flow, so the LED glows calmly.", svg: BG + circuit() + ledOn +
   `<circle cx="320" cy="92" r="40" fill="#ff3b30" opacity=".3" ${IN(1.4, "fade", 'data-blink="2.4"')}/>` +
   `<g ${IN(.2, "drop", 'data-d=".9"')}><rect x="262" y="256" width="116" height="28" fill="#17191d"/>${resistorBody(320, 270, 104, 28)}</g>` +
   dots("#loop", 10, 7, "#ffd166", 5, 'data-in="1.1"') +
   T(320, 318, "Resistor", `font-size="20" font-weight="700" text-anchor="middle" ${IN(1, "up")}`) +
   T(320, 190, "Calm, steady flow", `font-size="22" text-anchor="middle" fill="#a3a9b0" ${IN(2.2, "up")}`) },
 { d: 8, cap: "Inside: paint bands, a lacquer coat, a thin resistive film and a ceramic core.", svg: BG +
   `<g data-out="1.3">${resistorBody(320, 180, 300, 70)}<path d="M60 180H170M470 180H580" stroke="#b8bec4" stroke-width="5"/></g>` +
   `<g ${IN(1.5, "up")}><rect x="150" y="44" width="16" height="40" fill="#7a4a1c"/><rect x="200" y="44" width="16" height="40" fill="#111" stroke="#555"/><rect x="240" y="44" width="16" height="40" fill="#d52b1e"/><rect x="340" y="44" width="16" height="40" fill="#c9a43a"/>${lines(420, 60, ["Colour bands", "paint: shows the value"])}</g>` +
   `<g ${IN(2.9, "up")}><rect x="120" y="116" width="280" height="40" rx="20" fill="#dcbf8f" opacity=".9" stroke="#a88a5a"/>${lines(420, 132, ["Lacquer coat", "keeps out water"])}</g>` +
   `<g ${IN(4.3, "up")}><rect x="136" y="196" width="248" height="28" rx="6" fill="#4a4d52" stroke="#8b939b"/><path d="M144 202H376" stroke="#fff" stroke-opacity=".3" stroke-width="2"/>${lines(420, 206, ["Resistive film", "carbon or metal alloy"])}</g>` +
   `<g ${IN(5.7, "up")}><rect x="150" y="270" width="220" height="24" rx="12" fill="#f4f1ea"/>${lines(420, 278, ["Ceramic core", "insulates, takes heat"])}</g>` },
 { d: 7.5, cap: "A laser cuts a spiral groove in the film. The current must take the long road, which sets the exact value.", svg: BG +
   `<path id="lz" d="M160 128H480" fill="none"/><rect x="132" y="158" width="376" height="60" rx="12" fill="#4a4d52" stroke="#8b939b"/><path d="M140 166H500" stroke="#fff" stroke-opacity=".25" stroke-width="3"/>` +
   Array.from({length: 21}, (_, i) => { const x = 160 + i * 16; return `<path d="M${x} 160L${x + 12} 216" stroke="#d9dde1" stroke-width="2.5" ${IN((.5 + i * .19).toFixed(2), "fade", 'data-d=".2"')}/>`; }).join("") +
   `<g data-move="#lz" data-period="4" data-from=".4" data-once data-out="4.6"><rect x="-16" y="-44" width="32" height="28" rx="5" fill="#9aa3ab"/><path d="M0-16V30" stroke="#ff3b30" stroke-width="3"/><circle cy="30" r="6" fill="#ff8a80"/></g>` +
   T(320, 70, "Laser cutting a spiral", `font-size="22" text-anchor="middle" font-weight="700" ${IN(.3, "up")}`) +
   `<path id="zz" d="M140 188${Array.from({length: 22}, (_, i) => `L${154 + i * 16} ${i % 2 ? 170 : 206}`).join("")}L500 188" fill="none" stroke="#ef9560" stroke-width="2" stroke-dasharray="4 5" ${IN(4.7)}/>` +
   dots("#zz", 7, 5, "#ffd166", 5, 'data-in="4.9"') +
   T(320, 268, "Current takes the long road", `font-size="22" text-anchor="middle" fill="#ef9560" ${IN(5.1, "up")}`) },
 { d: 8, cap: "Metal caps and tin-coated copper leads finish it. Phones use chip resistors smaller than a grain of rice.", svg: BG +
   `<path d="M392 40V320" stroke="#3a3d42" stroke-width="2"/><rect x="128" y="152" width="144" height="40" rx="8" fill="#dcbf8f" stroke="#a88a5a"/>` +
   `<rect x="108" y="146" width="26" height="52" rx="5" fill="#c3c8cd" ${IN(.4, "left")}/><rect x="266" y="146" width="26" height="52" rx="5" fill="#c3c8cd" ${IN(.4, "right")}/>` +
   `<path d="M108 172H24M292 172H376" stroke="#b8bec4" stroke-width="5" ${IN(1.4, "draw", 'data-d=".7"')}/>` + flash(108, 172, 1.5, 16, "#ffd166") + flash(292, 172, 1.6, 16, "#ffd166") +
   T(200, 120, "Metal end caps", `font-size="20" text-anchor="middle" font-weight="700" ${IN(.7, "up")}`) +
   lines(200, 238, ["Tin-coated", "copper leads"], `text-anchor="middle" font-size="19" ${IN(1.9, "up")}`) +
   T(516, 80, "In phones:", `font-size="20" text-anchor="middle" font-weight="700" ${IN(2.9, "up")}`) +
   `<g ${IN(3.4, "grow")}><ellipse cx="470" cy="160" rx="38" ry="15" fill="#f3ecd8"/><path d="M444 154Q470 146 498 154" stroke="#fff" stroke-width="3" fill="none"/></g>` +
   `<g ${IN(3.9, "grow")}><rect x="560" y="151" width="32" height="18" rx="2" fill="#2e3035" stroke="#8b939b"/><rect x="556" y="151" width="8" height="18" fill="#c3c8cd"/><rect x="588" y="151" width="8" height="18" fill="#c3c8cd"/></g>` +
   T(470, 200, "rice grain", `font-size="16" text-anchor="middle" fill="#a3a9b0" ${IN(3.5)}`) + T(576, 200, "chip resistor", `font-size="16" text-anchor="middle" fill="#a3a9b0" ${IN(4)}`) +
   lines(516, 246, ["alumina base", "ruthenium oxide film", "glass coat", "nickel + tin ends"], `text-anchor="middle" font-size="17" ${IN(4.8, "up")}`, 22).replace('font-weight="700"', "") },
 { d: 7, cap: "Think of a narrow section of pipe: the pinch limits how much water gets through.", svg: BG +
   `<path d="M40 128H228L272 164H368L412 128H600V232H412L368 196H272L228 232H40Z" fill="#2b6cb0" opacity=".35"/>` +
   `<path d="M40 128H228L272 164H368L412 128H600M40 232H228L272 196H368L412 232H600" fill="none" stroke="#c3c8cd" stroke-width="5"/>` +
   `<path id="pa" d="M40 180H260" fill="none"/><path id="pb" d="M260 180H380" fill="none"/><path id="pc" d="M380 180H600" fill="none"/><path id="pa2" d="M40 150H226" fill="none"/><path id="pa3" d="M40 210H226" fill="none"/><path id="pc2" d="M414 150H600" fill="none"/><path id="pc3" d="M414 210H600" fill="none"/>` +
   dots("#pa", 5, 2.4, "#8ecdf7", 6) + dots("#pa2", 5, 2.4, "#8ecdf7", 6) + dots("#pa3", 5, 2.4, "#8ecdf7", 6) + dots("#pb", 4, 3.2, "#8ecdf7", 6) + dots("#pc", 3, 2.4, "#8ecdf7", 6) + dots("#pc2", 2, 2.4, "#8ecdf7", 6) + dots("#pc3", 2, 2.4, "#8ecdf7", 6) +
   lines(134, 82, ["Wire", "= wide pipe"], `text-anchor="middle" ${IN(.5, "up")}`) +
   lines(320, 250, ["Resistor", "= the narrow pinch"], `text-anchor="middle" fill="#ef9560" ${IN(1.6, "up")}`) +
   lines(506, 82, ["Voltage", "= water pressure"], `text-anchor="middle" ${IN(3, "up")}`) +
   lines(134, 284, ["Current", "= how much flows"], `text-anchor="middle" ${IN(4, "up")}`) }
]};

V.reflector = { title: "How a reflector works", poster: 3.2, scenes: [
 { d: 7, cap: "No battery, no bulb, yet it glows in your headlights.", svg: night + bike + car(20, 238) +
   `<path d="M194 258L460 196V320Z" fill="url(#beam)" ${IN(.3)}/>` +
   `<path d="M194 259L456 224" stroke="#ffd166" stroke-width="3" ${IN(1, "draw", 'data-d="1.1"')}/>` +
   `<circle cx="458" cy="223" r="34" fill="url(#rglow)" ${IN(2.1, "fade", 'data-blink="1.4"')}/>` +
   `<path d="M456 226L130 240" stroke="#ff6b5b" stroke-width="3" ${IN(2.2, "draw", 'data-d="1.1"')}/>` +
   lines(470, 70, ["No battery, no bulb", "it sends your light back"], `text-anchor="middle" ${IN(3.4, "up")}`) },
 { d: 6.5, cap: "A flat mirror bounces light away at an angle, so it misses the driver.", svg: night + car(20, 238) +
   `<path d="M470 140L530 260" stroke="#e9ecef" stroke-width="7" stroke-linecap="round" ${IN(.2)}/>` + T(500, 116, "Flat mirror", `font-size="20" font-weight="700" text-anchor="middle" ${IN(.3)}`) +
   `<path d="M194 259L500 200" stroke="#ffd166" stroke-width="3" ${IN(.8, "draw", 'data-d="1"')}/>` +
   `<path d="M500 200L370 320" stroke="#ffd166" stroke-width="3" ${IN(1.9, "draw", 'data-d=".9"')}/>` +
   `<g ${IN(3, "grow")}><path d="M110 180l28 28M138 180l-28 28" stroke="#ff5a4a" stroke-width="7" stroke-linecap="round"/></g>` +
   T(124, 160, "Misses the driver", `font-size="20" text-anchor="middle" fill="#ff8a7a" ${IN(3.2, "up")}`) },
 { d: 7.5, cap: "The back of a reflector is covered in tiny corner-cube prisms.", svg: BG +
   `<defs><clipPath id="disc"><circle cx="190" cy="180" r="128"/></clipPath></defs><circle cx="190" cy="180" r="140" fill="#8e1a13"/>` +
   `<g clip-path="url(#disc)" ${IN(.5, "grow", 'data-d=".8"')}>${(() => { let s = ""; for (let r = 0; r < 12; r++) for (let c = 0; c < 10; c++) s += cube(40 + c * 31.2 + (r % 2) * 15.6, 40 + r * 27, 18); return s; })()}</g>` +
   `<circle cx="190" cy="180" r="128" fill="none" stroke="#5a0f0a" stroke-width="4"/>` +
   `<path d="M230 142L392 112" stroke="#eef0f2" stroke-width="2" stroke-dasharray="5 5" ${IN(2)}/>` +
   `<circle cx="227" cy="148" r="22" fill="none" stroke="#fff" stroke-width="3" ${IN(1.9, "grow")}/>` +
   cube(500, 160, 84, ["#ff7a66", "#d7301f", "#8e1a13"], IN(2.3, "grow", 'data-d=".7"')) +
   T(470, 100, "1", `font-size="22" font-weight="700" text-anchor="middle" ${IN(3.4, "grow")}`) + T(462, 210, "2", `font-size="22" font-weight="700" text-anchor="middle" ${IN(3.8, "grow")}`) + T(540, 210, "3", `font-size="22" font-weight="700" text-anchor="middle" ${IN(4.2, "grow")}`) +
   lines(500, 290, ["Three walls at right angles,", "like the inside corner of a box"], `text-anchor="middle" font-size="18" ${IN(4.8, "up")}`) },
 { d: 7.5, cap: "Each bounce turns the light, and the corner sends it straight back where it came from.", svg: BG +
   `<path d="M340 80L440 180L340 280Z" fill="#9fe3f2" opacity=".18"/><path d="M340 80L440 180L340 280" fill="none" stroke="#eef0f2" stroke-width="5" stroke-linejoin="round"/>` +
   `<path d="M40 130H390V230H40" fill="none" stroke="#ffd166" stroke-width="4" stroke-linejoin="round" ${IN(.6, "draw", 'data-d="3.6"')}/>` +
   flash(390, 130, 2.15) + flash(390, 230, 2.6) +
   T(150, 116, "Light comes in", `font-size="19" text-anchor="middle" ${IN(.7, "up")}`) +
   T(456, 128, "bounce 1", `font-size="19" fill="#ffd166" ${IN(2.2)}`) + T(456, 240, "bounce 2", `font-size="19" fill="#ffd166" ${IN(2.7)}`) +
   T(150, 260, "...and goes straight back", `font-size="19" text-anchor="middle" fill="#ffd166" ${IN(4, "up")}`) +
   T(320, 330, "Drawn flat. A real corner has 3 walls, so it works at any angle.", `font-size="15" text-anchor="middle" fill="#a3a9b0" ${IN(4.8)}`) },
 { d: 7.5, cap: "Reflective road paint does the same trick with tiny glass beads.", svg: BG +
   `<circle cx="200" cy="180" r="80" fill="#d6f1ea" opacity=".18" stroke="#d6f1ea" stroke-width="3"/><path d="M150 140a62 62 0 0 1 40-22" stroke="#fff" stroke-width="4" fill="none" opacity=".5"/>` +
   `<path d="M20 150H126L280 180L126 210H20" fill="none" stroke="#ffd166" stroke-width="4" stroke-linejoin="round" ${IN(.5, "draw", 'data-d="3"')}/>` + flash(280, 180, 1.9) +
   T(200, 300, "One glass bead: bend, bounce, return", `font-size="18" text-anchor="middle" ${IN(.6, "up")}`) +
   `<path d="M392 40V320" stroke="#3a3d42" stroke-width="2"/><rect x="420" y="190" width="200" height="110" fill="#2a2c31"/><rect x="436" y="240" width="168" height="12" fill="#e9ecef" opacity=".45"/>` +
   `<path d="M620 120L440 230V262L620 200Z" fill="#fff3b0" opacity=".2" ${IN(3)}/>` +
   `<rect x="436" y="240" width="168" height="12" fill="#fffbe0" ${IN(3.4, "fade", 'data-blink="1.6"')}/>` +
   lines(520, 90, ["Road lines are", "sprinkled with beads"], `text-anchor="middle" font-size="19" ${IN(2.6, "up")}`) },
 { d: 8, cap: "Apollo astronauts left corner-cube reflectors on the Moon. Scientists still bounce lasers off them.", svg: BG +
   [[40, 40], [130, 90], [250, 30], [380, 150], [600, 200], [470, 250], [300, 210], [620, 30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#fff" opacity=".7"/>`).join("") +
   `<circle cx="100" cy="300" r="96" fill="#2b6cb0"/><path d="M40 260q30-30 60-10t50 20q-10 30-50 30t-60-40zM110 330q20-10 40 0t20 20h-60z" fill="#3f9e5a"/>` +
   `<circle cx="540" cy="92" r="56" fill="#c9cdd1"/><circle cx="520" cy="76" r="10" fill="#b0b5bb"/><circle cx="562" cy="112" r="7" fill="#b0b5bb"/><rect x="506" y="104" width="22" height="14" fill="#6b7178" stroke="#eef0f2" ${IN(.3)}/>` +
   `<path id="lb" d="M512 112L160 228" fill="none"/><path d="M160 228L512 112" stroke="#4ade80" stroke-width="3" ${IN(.8, "draw", 'data-d="1.2"')}/>` +
   dots("#lb", 3, 1.6, "#bbf7d0", 6, 'data-in="2.2"') +
   lines(330, 36, ["Apollo left corner cubes on the Moon"], `text-anchor="middle" font-size="19" ${IN(2.6, "up")}`) +
   lines(420, 290, ["Lasers bounce off them to measure", "the distance to the Moon"], `text-anchor="middle" font-size="18" ${IN(3.6, "up")}`).replace(' font-weight="700"', "") }
]};

/* ---------- player ---------- */
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ICON = { play: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" fill="currentColor"/></svg>', pause: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z" fill="currentColor"/></svg>', again: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 5a7 7 0 1 1-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M12 1.5v7l-4.5-3.5z" fill="currentColor"/></svg>' };
const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

function mount(box, id) {
  const v = V[id]; if (!v || !box) return;
  const total = v.scenes.reduce((s, x) => s + x.d, 0);
  let t = Math.min(v.poster || 1.5, total), playing = false, last = 0, si = -1, els = [], started = false;
  box.innerHTML = `<div class="vid"><div class="stage"><svg viewBox="0 0 640 360" role="img" aria-label="Animated explainer: ${v.title}"></svg>
    <button class="bigplay" type="button" aria-label="Play video: ${v.title}">${ICON.play}<span>Play video · ${fmt(total)}</span></button></div>
    <p class="vcap" aria-live="polite"></p>
    <div class="vctl"><button class="vpp" type="button" aria-label="Play">${ICON.play}</button>
    <div class="vch">${v.scenes.map((s, i) => `<button type="button" data-i="${i}" style="flex:${s.d}" aria-label="Scene ${i + 1} of ${v.scenes.length}"><i></i></button>`).join("")}</div>
    <span class="vtime"></span></div></div>`;
  const svg = box.querySelector("svg"), cap = box.querySelector(".vcap"), pp = box.querySelector(".vpp"), big = box.querySelector(".bigplay"), time = box.querySelector(".vtime"), chs = [...box.querySelectorAll(".vch button")];
  const starts = v.scenes.map((_, i) => v.scenes.slice(0, i).reduce((s, x) => s + x.d, 0));
  function setScene(i) {
    si = i; svg.innerHTML = v.scenes[i].svg; cap.textContent = v.scenes[i].cap;
    els = [...svg.querySelectorAll("[data-in],[data-out],[data-move],[data-blink],[data-fx]")].map(el => {
      const d = el.dataset, o = { el, d, base: el.hasAttribute("opacity") ? +el.getAttribute("opacity") : 1, inT: +(d.in || 0), D: reduce ? .001 : +(d.d || .6), fx: d.fx || "fade" };
      if (d.move) { o.path = svg.querySelector(d.move); o.len = o.path ? o.path.getTotalLength() : 0; }
      else if (o.fx === "draw" && el.getTotalLength) o.len = el.getTotalLength();
      if (o.fx === "grow") { el.style.transformBox = "fill-box"; el.style.transformOrigin = "center"; }
      return o;
    });
  }
  function render() {
    let i = 0; while (i < starts.length - 1 && t >= starts[i + 1]) i++;
    if (i !== si) setScene(i);
    const lt = t - starts[i];
    for (const o of els) {
      const { el, d, inT, D, fx } = o, p = lt < inT ? 0 : clamp((lt - inT) / D);
      let op = fx === "draw" ? (lt >= inT ? 1 : 0) : ease(p);
      if (d.out != null) op *= 1 - clamp((lt - +d.out) / .35);
      if (d.blink && !reduce) op *= .65 + .35 * Math.sin(lt * Math.PI * 2 / +d.blink);
      el.style.opacity = op * o.base;
      if (d.move) {
        if (!o.path) continue;
        const per = +(d.period || 3), from = +(d.from || 0);
        const f = d.once != null ? clamp((lt - from) / per) : ((((lt - from) / per + +(d.off || 0)) % 1) + 1) % 1;
        const pt = o.path.getPointAtLength(f * o.len); el.style.transform = `translate(${pt.x}px,${pt.y}px)`;
      } else if (fx === "draw") { el.style.strokeDasharray = o.len; el.style.strokeDashoffset = o.len * (1 - ease(p)); }
      else if (fx !== "fade") {
        const k = 1 - ease(p);
        el.style.transform = fx === "up" ? `translate(0,${k * 24}px)` : fx === "drop" ? `translate(0,${-(1 - back(p)) * 170}px)` : fx === "grow" ? `scale(${.15 + .85 * back(p)})` : fx === "left" ? `translate(${-k * 80}px,0)` : fx === "right" ? `translate(${k * 80}px,0)` : "";
      }
    }
    time.textContent = `${fmt(t)} / ${fmt(total)}`;
    chs.forEach((c, j) => { c.querySelector("i").style.width = (j < i ? 100 : j > i ? 0 : clamp(lt / v.scenes[j].d) * 100) + "%"; c.toggleAttribute("aria-current", j === i); });
  }
  function loop(now) {
    if (!playing) return; if (!box.isConnected) { playing = false; return; }
    t += Math.min(.1, (now - last) / 1000); last = now;
    if (t >= total) { t = total - .001; stop(true); }
    render(); if (playing) requestAnimationFrame(loop);
  }
  function play() { if (!started) t = 0; started = true; playing = true; last = performance.now(); big.hidden = true; pp.innerHTML = ICON.pause; pp.setAttribute("aria-label", "Pause"); requestAnimationFrame(loop); }
  function stop(ended) { playing = false; pp.innerHTML = ended ? ICON.again : ICON.play; pp.setAttribute("aria-label", ended ? "Replay" : "Play"); }
  pp.addEventListener("click", () => playing ? stop() : (t >= total - .01 ? (t = 0, play()) : play()));
  big.addEventListener("click", () => { play(); pp.focus({ preventScroll: true }); });
  chs.forEach((c, j) => c.addEventListener("click", () => { started = true; big.hidden = true; t = starts[j] + .001; render(); if (!playing) play(); }));
  render();
}
window.MXV = { has: id => Object.prototype.hasOwnProperty.call(V, id), mount, ids: () => Object.keys(V), length: id => V[id] ? V[id].scenes.reduce((s, x) => s + x.d, 0) : 0 };
})();
