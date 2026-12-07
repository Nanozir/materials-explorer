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
- An animated SVG/CSS explainer of about 30 seconds per entry, built from each entry's `storyboard`, with play/pause and captions.

## Phase 3: extras (the user picked all four)
- "Take it apart" explorer (click a phone, bike or pencil to see the material of each part)
- Quiz / flashcards (uses each entry's `quiz`)
- Compare two materials side by side (uses `props`)
- Material of the day on the home page

## Stage 4 checks (each phase)
- A fact-check subagent goes through the content.
- A code/UX subagent tests the page in Playwright at 400px, 720px and 1280px, in light and dark themes.
