# Film brief for Materials Explorer (by NanPan)

You write ONE short documentary-style explainer film for the website in /home/user/materials-explorer/.
Read these first:
- videos.js: the film engine plus two finished example films (V.resistor, V.reflector). Copy their style exactly.
- research/design-brief.md, section 3 "Film style".
- data.json: the entry for your id (summary, madeOf, parts, whyUsed, funFact, howMade, analogy, storyboard). Use ONLY facts that are in the entry (they were fact-checked). Don't add new numbers or claims.
- img/credits-video.json: the 3 photo plates for your id (img/v/<id>-1..3.jpg), with a "shows" line that says what is where.

## What to write
Create films/<id>.js and nothing else. Do NOT edit index.html, videos.js, data.json or any other file.
Skeleton:

    /* <Title>. Materials Explorer film, by NanPan. */
    MXV.define("<id>", k => { const { PLATE, PAPER, PT, LT, CO, CHAP, flash, dots, cubes, IN, xml, P, INK, PAPER_C, ORG, BLUE, INKP, COND, MONO } = k;
      return { title: "How a ... works", poster: 4, scenes: [ { d: 6.5, cap: "...", svg: ... }, ... ] }; });

The kit (all in a 640x360 frame):
- PLATE(src, "s0 s1 dx dy", inner): a photo with a slow Ken Burns move (scale s0 to s1, drift dx,dy px). Put the callouts in `inner` so they move with the photo. src = P + "<id>-1.jpg".
- PAPER(figLabel, catalogueNo): a drafting-paper background with a title block, e.g. PAPER("FIG. 1 · SECTION A–A", "EL-15").
- PT(x, y, text, attrs): ink text on paper.
- LT(name, sub, t, out): a lower-third name caption. At most once or twice per film.
- CO(n, x, y, ex, ey, lx, label, t, out, paper): a numbered callout. The marker is at (x,y), the leader goes to the elbow (ex,ey) and then horizontally to lx, and the label chip sits beyond lx. Chips are clamped to the frame automatically. Use paper=true on paper scenes. At most 3 on screen at once (use `out` to retire one).
- CHAP("01", "Title"): a chapter card, d about 1.8.
- flash(x, y, t): an orange highlight pulse. dots("#pathId", n, period, colour, r, extra): dots moving along a path.
- IN(t, fx, more): animation attributes. fx = fade|up|left|right|grow|draw|wipe; draw works on strokes.
- Patterns in DEFS you can use as fills: url(#hMetal), url(#hCeram), url(#hPlast), url(#hGlass), url(#grid16).
- Colours: ORG (orange, for "look here" and current/light), BLUE (dimension lines), INKP (ink on paper), PAPER_C, INK.
Catalogue numbers: capacitor EL-15, microchip EL-16, led EL-17, lithium-ion-battery EL-18, pcb EL-19, pencil EC-24.

## Shape of the film
5 to 7 scenes, 38 to 48 s in total (the ident and end slate are added automatically).
- Open on a photo plate with LT (name + a datasheet line) and 1–2 callouts.
- Then a CHAP card.
- Then 2–3 drafting-paper diagrams: a cutaway/section with hatches, how it works, and the analogy from the entry.
- Use at least 2 of the 3 photo plates.
Write the subtitles (cap) in plain, friendly language, at most about 20 words each. No emoji. Square, technical look. No cartoon faces.

## Placing things on photos
Make a gridded copy of each plate to read coordinates:
python3 -c "from PIL import Image,ImageDraw; im=Image.open('img/v/<id>-1.jpg').resize((640,360)); d=ImageDraw.Draw(im); [d.line([(x,0),(x,360)],fill=(0,255,255)) for x in range(0,640,40)]; [d.line([(0,y),(640,y)],fill=(0,255,255)) for y in range(0,360,40)]; im.save('/tmp/claude-0/s/618474296707/scratchpad/<id>-grid1.png')"
Then view it with the Read tool.

## Test it yourself (required)
A local server runs at http://localhost:8765 (if not: cd /home/user/materials-explorer && nohup python3 -m http.server 8765 &).
Capture the last frame of every scene:
mkdir -p /tmp/claude-0/s/618474296707/scratchpad/<id> && cd /tmp/claude-0/s/618474296707/scratchpad/<id> && IDS=<id> node /home/user/materials-explorer/tools_film_frames.js
Make one contact sheet with PIL and LOOK at it with the Read tool. Fix:
- labels running off the frame or overlapping each other
- callouts not pointing at the right thing in the photo
- text over busy areas
- script errors (the run prints errors)
Iterate at most 3 times.

Final reply (under 150 words): the scene list with durations, which plates you used, and anything you're unsure about.

## Added for batch 3+
- Read the 4 finished films in films/ (capacitor, microchip, led, lithium-ion-battery) as examples too. They are the house style.
- Mistakes reviewers had to fix in earlier films; avoid them:
  - wrong part names or labels on the wrong part (e.g. anode/cathode swapped)
  - diagrams that name the parts but don't show the mechanism (show WHY it works)
  - markers placed on the wrong spot of a photo or diagram; text overlapping other text
- Sound: the kit helpers already tag sounds (CO = marker, CHAP = chapter, flash = flash, LT = draw). Add a `data-sfx="hum" data-sfx-d="<seconds>"` attribute to ONE element only where electric current visibly flows (see the dots(...) replace trick in films/led.js). Don't add any other sounds. A pencil film probably needs no hum at all.
