# Materials Explorer: plan

Author: NanPan

## Refined prompt
Build a website that explains what everyday materials and objects are made of and why.
Readers are curious beginners who like analogies. Content is fact-checked against the web (thorough).
Build it in phases. Each phase is reviewed by subagents before it ships.

## Phase 1 (now): core + search
- 25 entries in 4 groups: metals, plastics & polymers, electronics, everyday & construction.
- Data in `data.json`, which the subagents' research files are merged into.
- Home: a "specimen tray" of drawn material swatches, which is the main picture. A big search box filters it live.
- Search: name, other names, keywords (with misspellings), uses, parts. Strips filler words ("what is … made of").
  Fuzzy "did you mean". Results say why they matched.
- Detail view at `#<id>`: tagline, summary, analogy, what it's made of (table of parts for objects), why it's used,
  everyday uses, property meters, fun fact, how it's made, related entries, sources.
- Category filter chips.
- Published as a private claude.ai artifact.

## Phase 2: videos
- 2a (done): video player engine + resistor and reflector videos.
- 2b-1 (now): make it look less AI-made (user feedback) and more like a real website.
  - Real photos (Openverse CC images, Unsplash/Pexels) for every entry, credited.
  - Layout from the user's wireframes: nav bar, hero carousel, card rows; a video-first detail page with sidebar; footer.
  - Documentary-style videos: photo plates with Ken Burns pan/zoom, callouts, lower thirds, chapter cards.
  - Redo the 2 existing videos in that style.
  - Research subagents: main photos, video plates, design brief (`research/design-brief.md`).
- 2b-2: more videos via subagents, two at a time (user choice). Batch 1 done: capacitor, microchip. Batch 2 done: LED, lithium-ion battery. Batch 3 done: PCB, pencil. Objects first (capacitor, microchip, LED, battery, PCB, pencil), then surprising
  materials (carbon fiber, glass, stainless steel, aluminium, PET, concrete, PVC, titanium).

## Phase 2c: sound (user request) (done)
- Sound for the films from safe, openly licensed sources (e.g. CC0 / Pixabay / Kenney), converted to MP3, credited.
- User's answers: sound effects timed to the films + a calm ambient electronic music bed + subtle website UI sounds.
  Sound is ON when a film is played, with a mute button that remembers the choice.
- Steps: research subagents find CC0/Pixabay/Kenney-style sounds and music (MP3, credited) -> plan the sound map per
  film event (wipe, marker, laser, light, current) -> build an audio layer in the player -> reviewer subagent checks
  levels, licences and timing.

## Phase 3: extras (the user picked all four)
- "Take it apart" explorer (click a phone, bike or pencil to see the material of each part)
- Quiz / flashcards (uses each entry's `quiz`)
- Compare two materials side by side (uses `props`)
- Material of the day on the home page

## Stage 4 checks (each phase)
- A fact-check subagent goes through the content.
- A code/UX subagent tests the page in Playwright at 400px, 720px and 1280px, in light and dark themes.
