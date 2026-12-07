# Materials Explorer

By NanPan.

A website about what everyday materials and objects are made of, and why: metals, plastics, electronics parts and building materials.
Each entry has an analogy, a parts table, property meters, a fun fact and sources. Search handles typos and full questions
("what are reflectors made of?").

- `index.html`: the site (a single page that loads `data.json` and `videos.js`)
- `videos.js`: the animated explainer engine and the video scenes
- `data.json`: 25 fact-checked entries
- `research/`: the raw research files per group, before the fact-check
- `PLAN.md`: the phased plan

Run it locally: `python3 -m http.server` in this folder, then open http://localhost:8000.
