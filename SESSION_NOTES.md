# Materials Explorer: session notes (full handover)

Written so work can continue after the chat is compacted. Author of the project: **NanPan** (never GTSA).
Last updated: 2026-12-07, after Phase 2c (sound) was published.

---

## 1. The user and how they want to work

**Standing preferences:**
- Keep answers brief.
- Use analogies when teaching.
- Remember repeated instructions.
- Never use personal information.
- Double-check math.
- Never use bank info.
- Personal projects: ask permission (and extent) before web searches. For this project they granted **thorough** web research, and "use resources on the web", "download from safe sources".

**Workflow they asked for** (their "/prompt-refiner"; no such skill exists, so it is done by hand):
1. **Questions** stage: ask clarifying questions first (AskUserQuestion).
2. **Research** stage: subagents divide the research.
3. **Planning** stage: written into `PLAN.md`.
4. **Check** stage: subagents review (fact-check and code/visual review).

- **Build in phases**, never everything at once ("you'll do worse then").
- **Films two at a time** (user choice, to save usage limits). The user hits 5-hour usage limits sometimes: be economical with subagents.
- A **Stop hook** asks to commit and push any uncommitted or untracked changes: always commit and push to `origin main` after changes.

**User feedback so far:**
- First films were "honestly good" but "clearly made by Claude". They wanted a more original look, using web resources.
- They sent a reference image of 9 classic website wireframes:
  1. carousel + 3 cards
  2. video + sidebar
  3. dark band carousel
  4. gallery
  5. portal with tabs
  6. magazine
  7. article with tabs
  8. comments
  9. profile/map
- Priority for films: **objects first, then surprising materials**.
- Sound answers: **sound effects + background music + website UI sounds**; **on by default with a mute button**; music mood **calm ambient electronic**.

---

## 2. Where everything lives

- **Live site** (private claude.ai artifact, owner-only): https://claude.ai/artifact/52Rf7xQ1eDkZaYVtFv9Sn9
  - slug `20977e75-1400-47a6-b5c2-c1a26ac4fcce`
  - current version **`1796714244-6d15`**; read mode `owner`, so no `shared_live` is needed
  - Publish with `mcp__claude-artifacts__publish_files` (patch mode keeps unlisted files).
  - Always pass `slug` + `base_version` (the last version id).
- **GitHub:** https://github.com/Nanozir/materials-explorer, branch `main`, remote `origin`.
  - The user created the repo, with GitHub's own one-line README initial commit, which I merged with `-X ours`.
  - Push with `git push -q origin main` (retry with backoff).
  - Commit trailer lines (from the session's attribution instructions):
    `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` and `Claude-Session: https://claude.ai/code/session_01HGSJPqeebzqQnYJ1ASHNXw`
  - git `user.name` is set to `NanPan` in this repo.
- **Local working copy:** `/home/user/materials-explorer` (cloud container, temporary: GitHub is the durable copy).
- **Scratchpad** (temporary test output): `/tmp/claude-0/s/618474296707/scratchpad`
  - `film-brief.md` is the brief given to film-writing subagents. A copy of its content is summarised in section 7 below.
- **Local test server:** `cd /home/user/materials-explorer && nohup python3 -m http.server 8765 &`
  - Playwright + Chromium are preinstalled (`require('playwright')`).

## 3. Files in the repo

| Path | What |
|---|---|
| `index.html` | The whole site (single page, hash routing). Loads `videos.js`, then `films/*.js`, then the main script. |
| `data.json` | 25 fact-checked entries, plus `photo` objects that `tools_merge_photos.py` adds. |
| `credits.json` | Built by `tools_merge_photos.py`: main photos + video plates actually used by films + audio credits. |
| `videos.js` | Film engine: kit, the resistor + reflector films, ident/slate, sound module (SND), player. |
| `films/<id>.js` | Films written by subagents: capacitor, microchip, led, lithium-ion-battery. |
| `img/<id>.jpg` (1200x800), `img/t/<id>.jpg` (480x320 thumbs) | Main photos for all 25 entries. |
| `img/v/<id>-1..3.jpg` (1280x720) | Video "plates" for resistor, reflector, capacitor, microchip, led, lithium-ion-battery, pcb, pencil. |
| `img/credits-main.json`, `img/credits-video.json` | Photo credits; the video ones have a `shows` field describing what's where. |
| `audio/sfx/*.mp3` | 12 sound effects. |
| `audio/music/bed-1..3.mp3` | Music beds. |
| `audio/credits-audio.json`, `audio/credits-music.json` | Audio credits. |
| `research/{metals,plastics,electronics,everyday}.json` | Raw research before the fact-check. |
| `research/design-brief.md` | Design direction from the design-research subagent. |
| `tools_merge_photos.py` | Attaches photos to data.json, builds thumbs, builds credits.json (only plates used by existing films, plus audio). **Run it after adding films or photos.** |
| `tools_film_frames.js` | `IDS=a,b node tools_film_frames.js` (run from a scratch dir) captures the last frame of every scene as `fr-<id>-<n>.png`. |
| `PLAN.md` | Phased plan. `README.md`: short project readme. |

## 4. Content: the 25 entries

Catalogue numbers are assigned by category order: ME metals, PL plastics, EL electronics, EC everyday & construction.

- **Metals (ME-01..06):** carbon-steel, stainless-steel, aluminium, copper, brass, titanium
- **Plastics & Polymers (PL-07..13):** acrylic, polycarbonate, pet, polyethylene, pvc, nylon, rubber
- **Electronics (EL-14..19):** resistor, capacitor, microchip, led, lithium-ion-battery, pcb
- **Everyday & Construction (EC-20..25):** reflector, glass, ceramic, concrete, pencil, carbon-fiber

**Entry schema:**
- `id`, `name`, `kind` (material/object), `category`, `aka[]`, `tagline`, `summary`, `madeOf`
- `parts[]{part,material,why}`
- `whyUsed[]`, `usedIn[]`, `analogy`, `funFact`, `howMade`
- `props{density_g_cm3, meltingPoint_C, conductsElectricity, magnetic, recyclable, relativeCost 1-5, strength 1-5, weight 1-5, notes}`
- `searchKeywords[]` (includes misspellings, e.g. "reflexes" for reflectors)
- `related[]`, `quiz[3]{q,choices,answer,explain}`, `storyboard[]`, `sources[]`
- `photo{file,thumb,title,creator,license,license_url,source_url,alt}`

**Weight scale** follows density: under 1 g/cm³ = 1; 1–3 = 2; 3–6 = 3; 6–8.2 = 4; above 8.2 = 5.

**Research:** 4 subagents researched the entries (thorough, at least 2 sources per fact). A fact-check subagent then fixed 14 issues, including:
- reflector melting point set to null
- polycarbonate "250x" now called a marketing figure
- concrete °F conversion
- pencil "never contained lead": old paint did contain lead
- copper strength raised to 3
- carbon fiber weight raised to 2
- others

Extra search keywords were added later (water bottle, chip, tin can, glasses, cups, shoes, car, wire, etc.).

**The user's original examples:**
- **Reflectors:** usually acrylic (PMMA), sometimes UV-coated polycarbonate. Corner-cube prisms send the light back.
- **Resistor:** a ceramic rod coated with a carbon or metal film, metal end caps, tin-coated copper leads, lacquer and colour-band paint.

## 5. Website design (Phase 2b-1 redesign)

**Direction:** "museum collection register meets engineering datasheet". The design brief proposed a cream ground, a serif and orange. I changed that, because cream + serif + rust reads as AI-made.

**Look:**
- **Ground:** white; dark theme graphite `#121619`.
- **Ink:** `#16181b`.
- **Drafting blue** `#1f4e8c` (dark theme `#8db6ea`) for links.
- **Signal orange** `#c6461a` (dark theme `#ff7a3d`), only for "look here".
- **Fonts:** IBM Plex Sans Condensed 700 for titles and labels, IBM Plex Sans for body, IBM Plex Mono for numbers.
- **Icons:** Phosphor 2.1.2 from jsdelivr (`<i class="ph ph-...">`).
- **Bug fixed:** my photo frame class was renamed from `.ph` to `.pic`, because `.ph` clashed with Phosphor.
- **Shapes:** square corners, hairline rules, no shadows.

**Signature details:**
- catalogue numbers
- resistor colour-code bands beside each number (they spell the number's digits)
- category stripes in resistor colours (brown, red, orange, yellow)
- ANSI-style hatch patterns as placeholders
- museum-style "Object details" record card, with "Cite this page"
- datasheet table
- spec scales with grey reference marks for steel and PE
- mini quiz ("Questions people ask")

**Pages** (hash routes, plain `#name` only):
- **Every page:** utility strip (count, Sound on/off switch, "Materials Explorer · by NanPan"); masthead (logo, nav Metals · Plastics · Electronics · Everyday & Construction · Films · About, search); breadcrumb; dark footer.
- **Home:**
  - hero carousel (resistor, reflector, copper, carbon-fiber, glass); native scroll-snap, arrows, 01/05 counter, Ken Burns
  - "Three ways in" cards
  - "Object of the day" with category tabs, plus a "Most looked-up" sidebar
  - dark Films band
  - "The collection" grid by category, with a Grid/Register (table) toggle
- **Search results:** shown when the query is non-empty and the hash is not an entry. Rows say "Matched …" with highlights. The sidebar filters by drawer with counts, plus popular searches.
- **Category pages** `#metals #plastics #electronics #everyday`: header band with hatch, grid, sidebar (shared properties, films, other drawers).
- **`#films`:** all films.
- **`#about`:** method text, plus the credits table "Image, sound and music credits", including incompetech attribution text.
- **Detail `#<id>`:**
  - film player first (else the photo + credit)
  - tabs: Overview / Made of / Properties / How it's made / Sources
  - "Questions people ask" quiz
  - sidebar: record card, photo + credit, related objects, up-next films

**Search:**
- Normalises: lowercase, strips apostrophes, aluminum → aluminium, fibre → fiber.
- Stemming: plural s/es/ies, keeping -ss/-us/-is endings.
- Ignores filler words (what, is, made, of, …; NOT "can").
- Field weights: name 10, aka 8, keywords 6, usedIn 4, parts 4, madeOf 2, about 1.
- Matching: exact word ×1.5, prefix ×.6, substring ×.4; phrase bonus; tie-break bonus.
- Fuzzy "did you mean": Levenshtein against a vocabulary built from name + aka (≤1 edit for 5–7 letters, ≤2 for 8+).
- Falls back to partial (some-words) matches.
- Enter opens the top result; "/" focuses search.

## 6. Photos

- **Main photos:** 25. 18 from Wikimedia Commons, 5 from Unsplash (copper, acrylic, polycarbonate, PET, concrete), 2 from Pexels (PVC, nylon).
  - Licences: CC0, PD, CC BY 2.0/4.0, CC BY-SA 3.0/4.0, Unsplash, Pexels. No NC or ND.
  - Weaker picks: concrete (plain wall), polycarbonate (water-cooler jugs), PVC (cluttered), polyethylene (HDPE pipe coils).
- **Video plates:** 24, all Unsplash/Pexels. Openverse was throttled (429/504) and Wikimedia rate-limited this IP early on. The plates agent noted missing ideal shots: reflector prism macro, cut-open resistor, MLCC cutaway, die macro, pencil slats.
- **Publishing rule I follow:** look at every image before publishing (contact sheets). Only publish plates that a film uses; `credits.json` lists only those.

## 7. Films (documentary style)

**Engine** (`videos.js`):
- **Frame:** 640x360 SVG stage. A film is `{title, poster, scenes:[{d, cap, svg}]}`.
- **Automatic bookends:** the player adds an **ident** (catalogue number typed out, ruler, colour bands, "MATERIALS EXPLORER"; 2.4 s) and an **end slate** (photo credits, a MUSIC credit line, "Materials Explorer · NanPan"; 3.2 s).
- **Scene changes:** an orange line wipe.

**Animation attributes:**
- `data-in`, `data-fx` (fade|up|left|right|grow|draw|wipe), `data-d`, `data-out`, `data-blink`
- `data-move="#path"` with `data-period`, `data-off`, `data-from`, `data-once`
- `data-kb="s0 s1 dx dy"` (Ken Burns)
- `data-sfx="name"` with optional `data-sfx-d` (sound)

**Kit:** `MXV.define(id, kit => film)`. The kit contains:
- `PLATE(src, kb, inner)`: photo with Ken Burns move
- `PAPER(fig, no)`: drafting paper with grid and a title block
- `PT(x, y, text, attrs)`: a `fill` in attrs now wins
- `LT(name, sub, t, out)`: lower third
- `CO(n, x, y, ex, ey, lx, label, t, out, paper)`: numbered callout; chips are clamped inside the frame; at most 3 on screen
- `CHAP(n, title)`, `flash`, `dots`, `cubes`, `IN`, `xml`, `P` (= "img/v/")
- colours `INK`, `PAPER_C`, `ORG`, `BLUE`, `INKP`; font attributes `COND`, `MONO`
- hatch patterns `#hMetal #hCeram #hPlast #hGlass`, `#grid16`

**Player:**
- big "Watch the film · m:ss" button
- subtitles under the stage
- play/pause, scene-chapter bar, time
- mute button
- `box._seek(seconds)` is a test hook

**Finished films** (all reviewed and published):

| id | Film | Notes |
|---|---|---|
| resistor | EL-14 "How a resistor works" | Built-in, by me. Photo plates; FIG.1 section A–A cutaway; FIG.2 laser trimming spiral; chip resistor plate; FIG.3 water analogy. |
| reflector | EC-20 "How a reflector works" | Built-in, by me. Bike reflector plate; FIG.1 mirror vs corner; macro + magnifier of corner cubes; FIG.2 prism bounces; road markings; FIG.3 lunar laser ranging. |
| capacitor | EL-15 | Subagent. Reviewer fixed anode/cathode foil labels and tower legs. |
| microchip | EL-16 | Subagent. Reviewer fixed the boron hole marker and added a gate to the transistor so it is really a switch. |
| led | EL-17 | Subagent. Reviewer made the anode leg longer and added "Red: AlGaInP crystal". |
| lithium-ion-battery | EL-18 | Subagent. Reviewer fixed ion placement and analogy overlaps. |
| pcb | EL-19 | Subagent (batch 3). FIG.1 layer stack, FIG.2 etching (hum on current dots), FIG.3 city-map analogy. Reviewer moved the track callout onto a thin track, boxed R147. |
| pencil | EC-24 | Subagent (batch 3). FIG.1 section + end view, FIG.2 graphite sheets, FIG.3 H–B scale (mix illustrative). No hum. Reviewer: "Wood casing, usually cedar", moved SECTION B–B label. |

**Film brief for subagents** (now in the repo: `tools/film-brief.md`):
- Write ONLY `films/<id>.js`.
- Use only facts from that entry in `data.json`.
- 5–7 scenes, 38–48 s in total.
- Open on a plate with LT + 1–2 callouts, then a CHAP, then 2–3 drafting-paper diagrams (cutaway with hatches, how it works, the analogy).
- Use at least 2 plates.
- Subtitles of about 20 words or fewer; no emoji; no cartoon faces.
- Gridded plate copies help read coordinates.
- Test frames with `tools_film_frames.js` and look at a contact sheet.
- Tell the agent to read the finished films as examples, and to avoid the mistakes reviewers fixed: wrong part names, diagrams that don't show the mechanism, misplaced markers.

**Process per batch:**
1. Add `<script src="films/<id>.js">` lines to index.html after `films/lithium-ion-battery.js`.
2. Spawn 2 writer subagents (background).
3. Commit each film as it lands.
4. Run `tools_merge_photos.py`.
5. Capture frames and look at contact sheets myself.
6. Spawn 1 reviewer subagent (facts with web search + visuals; it fixes directly).
7. Re-check the fixed scenes.
8. Publish: index.html, credits.json, data.json, videos.js if changed, the films, the used plates.
9. Commit and push.

## 8. Sound (Phase 2c, done and published)

**SND module** in `videos.js`:
- Web Audio, created on a user gesture.
- Bus gains: sfx .5, music .32, ui .28.
- Mute is saved in `localStorage` key `mx-muted`; the `mx-mute` event syncs the player and site toggles.
- Missing files fail silently.

**Effects** fire from `data-sfx` tags:
- Kit helpers tag: CO = marker, CHAP = chapter, flash = flash, LT = draw, ident characters = type, WIPE = wipe.
- Resistor has laser + hum.
- Reviewer added hum to capacitor FIG.1, LED FIG.2 and battery FIG.2.
- Events are deduped per name+time; seeking doesn't fire past events.

**Music:** `bedFor(id)` picks a bed from a hash of the id. It fades in on play, out on stop/end, and loops.

**UI sounds:**
- click: tabs, filters, toggles, day tabs
- slide: carousel arrows
- correct / wrong: quiz
- The first pointerdown anywhere preloads UI and film effects.

**Files:**
- **Effects (all CC0):**
  - wipe: xkeril, Freesound
  - marker: Kenney Interface Sounds select_002
  - draw: Trtle.T "Pencil stroke sharp"
  - type: chris112233 key-clack
  - laser: JoelAudio ELECTRIC_ZAP_001
  - flash: Qvantor glass ping
  - hum: chungus43A 50 Hz mains hum, 2 s loop
  - chapter: Kenney impactSoft_heavy_000, with higher harmonics layered in
  - click: Kenney click_002
  - correct: Kenney confirmation_001
  - wrong: Kenney question_004
  - slide
- **Music (CC BY 4.0, Kevin MacLeod, incompetech.com):**
  - bed-1 "Numinous Shine" (warm pad)
  - bed-2 "Floating Cities" (light pulse)
  - bed-3 "Mirage" (minimal glassy). Tagged "eerie" on its source site; if the user finds it too tense, swap in "Light Awash".
- Levels were adjusted by the reviewer: wipe −3 dB, hum −3 dB, marker/click given tails, correct −5 dB, wrong −9 dB.
- **Nobody could listen:** the user should listen and report problems.

## 9. What's next

1. ~~Batch 3 films: pcb and pencil~~ **Done and published** (version 1796714244-6d15). All 6 object films finished.
2. Next: films for **surprising materials**: carbon-fiber, glass, stainless-steel, aluminium, pet, concrete, pvc, titanium. These need new video plates first, via a plates research subagent.
3. **Phase 3 extras** (the user picked all four): a "take it apart" explorer (phone, bike, pencil); quiz/flashcards (from `quiz`); compare two materials (from `props`); material of the day (partly done as "Object of the day").

**Each phase:** questions → research subagents → plan → subagent review; publish; commit and push.
