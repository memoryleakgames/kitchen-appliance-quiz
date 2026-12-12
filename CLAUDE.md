# Which Kitchen Appliance Are You?

Studio-wide rules (stack, look, palette, tone, git) are in `../CLAUDE.md`. This file adds quiz-specific detail.
Repo `memoryleakgames/kitchen-appliance-quiz` (launched 4 Dec 2026), served by GitHub Pages at
https://memoryleakgames.com/kitchen-appliance-quiz/.
`DESIGN.md` holds the design the owner approved on 4 Dec 2026 (full doc: https://claude.ai/artifact/3k9y2E2xgywT4zpjMUf41N);
change it when the rules change.

## Layout
Classic scripts sharing `window.Quiz`; load order audio, data, quiz, card, input, menus, main.
- `js/data.js` – all content: `RESULTS` (12 appliances: name, accent, line, traits, blurb, friend, clash),
  `QUESTIONS` (10 x 4 answers; `p` gives 2 points to the main appliance and 1 to a runner-up), `RELATED`
  (fake quiz titles linking to our other games), and the 32x32 sprites as shape lists (`b` outlined box, `r` rect,
  `x` cut a hole, `f` face) with the `PAL` colour letters. `spriteCanvas(id, scale)` / `drawSprite()` draw them at whole scales.
- `js/quiz.js` – `Quiz.score(picks)`: highest total wins; ties go to the appliance the latest answers favoured.
- `js/card.js` – `Quiz.drawCard(canvas, id, "square" | "wide")`: the 1080x1080 share card and the 1200x630 link preview.
- `js/main.js` – screens (start, question, calc, result, gallery), keyboard, share / save image / copy link.
  Result modes: `mine` (just finished, or your own result page), `friend` (someone else's result page), `browse` (from the gallery).
  Console helpers: `Quiz.debug.result(id)`, `.friend(id)`, `.browse(id)`, `.gallery()`.

## Result pages (generated)
`<id>/index.html` (12 folders) are copies of `index.html` made by `python tools/make_pages.py`, with `<base href="../">`,
their own preview tags and `data-result` on `<body>`. Never edit them by hand: edit `index.html` and run the script.
It also renders, with headless Edge, `images/share/<id>.png`, `images/social-card.png`, `images/home-card.png`
(1200x675, for the home page card) and `icons/`. `--pages-only` skips the pictures.

## Balance
After changing any answer's points, open `tools/balance.html`: it plays all 4^10 runs and every result must land
between 6% and 11%. At approval: 6.5%–10.0%.

## Notes
- No back button on purpose ("No take-backs"). Keys 1–4 or A–D pick answers, so W/A/S/D don't move here (an exception
  to the studio controls standard); arrows, the D-pad and the stick do. Back does nothing during the questions.
- Controls, How to play and Settings follow the studio standard: `js/input.js` is a copy of `site/brand/input.js`, and
  `js/menus.js` (the same file in every game that has it) adds the two dialogs, TV zoom (`--ml-zoom`) and glue.
  Start / P opens Settings, since there's nothing to pause. Sound and volume come from the shared `ml.settings`.
- Saved data: `localStorage` keys `kaq.last` (last result id), `kaq.seen` (ids you've been). `kaq.muted` is only read once, to carry an old mute over to `ml.settings`.
- The share text is "I'm the X: <line> Which kitchen appliance are you?" plus the result page's link.
- Save image needs the page served over http(s); opened from disk the canvas can't be exported (it says so).
- Local server: launch config `kitchen-appliance-quiz` (port 8150) in `memoryleakgames/.claude/launch.json`
  serves the whole studio folder, so the quiz is at http://localhost:8150/kitchen-appliance-quiz/ and result pages
  at the same paths as on the live site.
