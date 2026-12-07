# Materials Explorer: design brief (v2)

Direction: **"collection register meets engineering datasheet."** Pages read like a museum's online collection (Science Museum Group) crossed with a distributor's product page (DigiKey). Films use broadcast-documentary language: real photos, technical-drawing diagrams, precise callouts.

## 1. Site structure (mapped to the owner's wireframes)

**Every page:** a thin utility strip ("25 objects in the collection · By NanPan", theme toggle); a masthead (wordmark left; nav Metals · Plastics · Electronics · Everyday & Construction · Films · About; search right); a breadcrumb ("Home › Electronics › Resistor", as Explain That Stuff does); a dark footer band.

**Home** (wireframes 1, 5, 3), in order:
1. **Hero carousel**, full width, 16:7: five real macro photos with a slow Ken Burns drift. Caption block bottom-left (catalogue no., title, one line, "Watch the film (0:40)"). Arrows on the edges; a "02 / 05" counter with a progress rule instead of dots; photo credit bottom-right.
2. **Three ways in**: 3 cards (photo, title, 2 lines, text button): Search by object · Browse by material · Watch the films.
3. **Object of the day**: category tabs over a featured block (big photo + summary); sidebar "Most looked-up", 5 rows with thumbnails.
4. **Film strip**: dark band, horizontal carousel of 4 poster cards (duration, catalogue no.) with arrows.
5. **The collection**: thumbnail grid by category, with a Grid / Register (table) toggle.

**Search results** (wireframe 6): "7 results for 'reflector'" and "Did you mean…". Main column: rows with a 4:3 thumbnail, catalogue no., title and a "Matched: other name 'cat's eye'" line. Sidebar: category filters with counts ("Plastics (6)", as MaterialDistrict does), then popular searches.

**Category view** (wireframes 4 + 6): header band (big photo, intro, the category's hatch as a margin strip); thumbnail grid; sidebar "Shared properties" and "Films in this category".

**Detail page** (wireframes 2 + 7 + 4): title block (catalogue no., name, other names). Left 8 columns: **film player first**, then tabs Overview · Made of · Properties · How it's made · Sources, then "Questions people ask" (the quiz as a Q&A, wireframe 8). Right 4 columns: "Object details" record card, photo gallery (big + 3 thumbs), "Related objects" list with thumbnails, "Up next" films. Bottom: "Alternatives" table.

**About** (wireframe 9): author, method, all sources and image credits; optional "Where it comes from" map.

## 2. Visual identity

**Type** (one Google Fonts link):
`https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,500;6..72,700&family=IBM+Plex+Sans:wght@400;600&family=IBM+Plex+Sans+Condensed:wght@500;700&family=IBM+Plex+Mono:wght@400;500&display=swap`
- Headlines: Newsreader 500, 40–56px (an editorial serif, not a tech grotesk).
- Body: IBM Plex Sans 400, 17/1.6.
- Nav, labels, captions, lower-thirds: Plex Sans Condensed; labels uppercase, +0.06em.
- Catalogue nos., values, units: Plex Mono, tabular figures.

**Palette** (light / dark):

| Token | Light | Dark |
|---|---|---|
| ground (paper) | #F3F0E8 | #121619 |
| surface | #FBFAF6 | #1A1F23 |
| ink | #1B1C1E | #E9E5DA |
| muted | #5E5A52 | #A39E93 |
| rule | #CFC8B8 | #343C42 |
| drafting blue (links, diagrams) | #1F4E8C | #8DB6EA |
| signal orange ("look here", focus) | #D9531E | #FF7A3D |

Categories take the **resistor colour code**, used only as stripes, never behind text: Metals brown #7A4A1C, Plastics red #C0392B, Electronics orange #E67E22, Everyday yellow #E8B923.

**Grid:** 12 columns, 1200px max, 24px gutters, 8px baseline. Square corners (0–2px), 1px hairline rules instead of shadows, a 4px category stripe on top of cards, text left-aligned.

**Images:** real photos (Wikimedia Commons, Unsplash; at least 1600px wide); 4:3 on cards, 16:9 in the hero and player. Each gets a TASL credit underneath, in Condensed 12px: "Photo: Copper wire — J. Doe / Wikimedia Commons / CC BY-SA 4.0". Captions start "Photo:", "Film:" or "Diagram:" (after Explain That Stuff).

**Icons:** Phosphor regular. `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/regular/style.css">` (unpkg works with the same path), then `<i class="ph ph-ruler"></i>`. Also: `ph-magnifying-glass`, `ph-cpu`, `ph-flask`, `ph-hammer`, `ph-play`.

**Signature details**
1. **Catalogue numbers** in Material ConneXion's MC# style (`ME-03`, `PL-06`, `EL-14`, `EC-21`) on cards, URLs, film slates and the citation.
2. **Colour-code bands:** four tiny resistor bands drawn beside every catalogue no.
3. **ANSI section-lining hatches** as SVG patterns (single 45° lines for general/iron, paired lines for steel, solid+dashed for copper/brass, ticked lines for aluminium, crosshatch for insulation). Used in category headers, image placeholders and diagrams.
4. **Object details record** with museum field labels (Made of: · Category: · Process: · Object number: · Credit:), plus "Cite this page".
5. **Datasheet table** after DigiKey's attribute list: label/value rows, values in mono with units (`2.70 g/cm³`).
6. **"Alternatives" table** after DigiKey's Substitutes: Material · Type (Direct / Upgrade / Similar) · Trade-off.
7. **Scale bar** (ruler ticks, "10 mm") on product photos.
8. **Spec scales** replace the meters: a ticked axis with a ▼ marker and grey reference marks for familiar materials.
9. **Numbered source markers** [1] in the text, linking to the Sources tab.

## 3. Film style (SVG + JS, 640×360)

**Order** (~40 s): ident (1.8 s) → chapter card → photo plates with callouts → technical diagram → data scene → end slate (2.5 s).

- **Ident:** ink #16181B. The catalogue no. types on in Mono 18px at (48,170), 40 ms per character. A ruler draws from x=48 to 592 at y=186 (ticks every 8px, every 5th one 6px tall). Then the code bands wipe in, and "MATERIALS EXPLORER" appears in Condensed 700 13px, +0.14em.
- **Chapter card** (1.4 s): "01" in Mono 14px orange at (48,150); title in Newsreader 38px below; a hairline rule draws in over 0.5 s.
- **Photo plates (Ken Burns):** an `<image preserveAspectRatio="xMidYMid slice">`. Over 6–8 s the engine moves scale 1.00→1.10 and translates ±24px, sine-in-out. Alternate pan direction; push toward the detail being described. Add a static `feTurbulence` grain (4%) and a soft vignette.
- **Lower-third:** at (32,282), a 3px orange bar plus a 40px ink plate (88%). Name in Condensed 700 20px uppercase; subline in Mono 12px (`ME-03 · Al · 2.70 g/cm³`). In: clipPath wipe from the left, 0.35 s cubic-out. Out: 0.25 s.
- **Callouts:** marker circle r=11, 2px orange stroke, number in Mono 13px. Leader 1.5px white, elbowed 45° then horizontal, ending in a dot; draws on via `stroke-dashoffset` in 0.4 s. Label in Condensed 15px on a square ink chip. At most 3 at once, never covering the detail.
- **Diagrams (drafting sheet):** paper #F3F0E8 with a 16px grid #E2DCCD; ink outlines 1.5px; blue dimension lines with arrowheads and mono values. Cutaway: a section plane slides across and the cut faces fill with the material's ANSI hatch (Branch Education's "step inside", in 2D). Title block bottom-right: `FIG. 2 · SECTION A–A · NOT TO SCALE · ME-03`.
- **Data:** values on a ticked axis; numbers count up in Mono.
- **Transitions:** hard cuts within a chapter; 0.3 s dip to ink between chapters. Signature wipe: a vertical orange line sweeps 0→640 in 0.4 s. Cubic-out in, cubic-in out; no bounce.
- **End slate:** photo credits in Mono 11px, then "Materials Explorer · NanPan"; the ruler retracts.
- Captions stay under the stage as subtitles. Safe areas: 32px action, 48px title.

## 4. Do / don't

**Do:** real credited photos; hairline rules, square corners, left alignment; catalogue numbers, units, tabular figures; drafting hatches and dimension lines; varied pan directions; one orange for "look here".

**Don't:** dark rounded shadow cards; emoji; gradient blobs; pill chips everywhere (use underlined tabs and plain filter lists); centred heroes; bouncy pop-ins; cartoon cars or faces; stroke-outlined white text; more than 3 callouts; generic stock "AI glow" imagery.

## Sources
- https://collection.sciencemuseumgroup.org.uk/objects/co8084947/stephensons-rocket-steam-locomotive ; https://collection.sciencemuseumgroup.org.uk/about
- https://www.explainthatstuff.com/resistors.html
- https://www.digikey.com/en/products/detail/stackpole-electronics-inc/CF14JT220R/1830334
- https://materialdistrict.com/material/
- https://en.wikipedia.org/wiki/Material_ConneXion ; https://learn.library.torontomu.ca/mcx/about-mcx
- https://www.branch.education/
- https://kurzgesagt.org/youtube/
- https://www.wikipedia.org/wiki/How_Its_Made ; https://www.manufacturing.net/home/article/13055620/the-making-of-how-its-made
- https://tvtropes.org/pmwiki/pmwiki.php/WebVideo/TechnologyConnections
- https://en.wikipedia.org/wiki/Ken_Burns_effect ; https://www.backstage.com/magazine/article/ken-burns-effect-12862/
- https://soundstripe.com/blogs/a-documentarians-guide-to-lower-thirds ; https://www.storyblocks.com/resources/blog/lower-thirds-for-video
- https://knightcenter.utexas.edu/JC/courses/DATA0819/Eng/The-annotation-layer.pdf (NYT "annotation layer")
- https://commons.wikimedia.org/wiki/Commons:Credit_line
- https://www.globalspec.com/reference/68262/203279/Standards-for-Drawings ; https://help.autodesk.com/cloudhelp/2025/ENU/AutoCAD-Customization/files/GUID-A6F2E6FF-1717-44B6-A476-0CA817ADD77E.htm ; https://blog.draftsperson.net/cs-hatch-library-collection/ (ANSI hatches)
- https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/
