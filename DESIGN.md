# Which Kitchen Appliance Are You?: design (approved 4 Dec 2026)

Full design doc: https://claude.ai/artifact/3k9y2E2xgywT4zpjMUf41N. This is the short version kept with the code.

*Ten questions. One appliance. No take-backs.*

## Pitch
A personality quiz that pretends to be an over-excited 2011 quiz site, **QuizzTastic!**, drawn in the studio's blocky
style. Ten questions about millennial life now, then one of 12 kitchen appliances with a pixel picture and an
affectionate roast. The result card is made to share, and each result has its own page so a shared link previews
that appliance. It's the studio's cheapest traffic builder: the card is its own advert.

## A run
Start screen → 10 questions (4 answers each, one per screen, tap to move on, **no back button**) → about 2 seconds
of "Calculating…" (tap to skip) → result. About 2 minutes.

## Results (12)
Air fryer, toaster, slow cooker, blender, microwave, stand mixer, dishwasher, fridge, kettle, bread maker,
espresso machine, rice cooker. Each has a one-liner and 3 traits (on the card), a ~50-word write-up, and
"Gets on with / Clashes with". Every result card says "Only 4% of people get this result!" (a parody of fake rarity claims).

## Scoring
Each answer gives 2 points to one appliance and 1 to a runner-up; highest total wins; ties go to the appliance the
latest answers favoured. `tools/balance.html` checks every result comes up 6–11% of all possible runs.

## Sharing
1080x1080 canvas card. Phones: Share (share sheet with image, text and link). Everywhere: Save image, Copy link.
Each result has a static page (`/kitchen-appliance-quiz/<id>/`) with its own 1200x630 preview; a friend who opens it
sees "Your friend is the X" and a "Take the quiz" button; the person who got it sees their share buttons.

## Replay and extras
Retake; a gallery of all 12 (nothing locked, ticks on the ones you've been); a "Related quizzes" strip of fake quiz
titles that link to our other games.

## Look, sound, devices, analytics
Studio frame with grape and sunny; 32x32 code-drawn sprites with little faces; synthesized click, dial-up warble and
ta-da with a remembered mute. Answers stacked on tall phones, 2x2 on wide or short screens; every screen's main button
shows at 700x260. Cloudflare page views only (quiz page and result pages); nothing else collected.

## Not in the first version
More quizzes; real "what everyone got" stats, comments or accounts (need a server).
