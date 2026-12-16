# Midnight Corner Store — Spot the Difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/furlenmick/midnight-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/furlenmick/midnight-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

A hand-drawn spot-the-difference game for the
[make.fun bounty](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).
Two pictures that look the same — but seven things quietly changed.

## Scenes

1. **The Midnight Corner Store** — shelves of jars, a shop cat, and a window
   onto a quiet street.
2. **The Reading Room** — tall shelves, a desk under the window, tea going cold.
3. **The Courtyard at Dusk** — lanterns, an apple tree, and the last of the light.

Every scene is drawn in pure SVG from code in `game/src/` — no image files,
no network requests, plays offline from `game/index.html`.

## How to play

- Click either picture where it differs from its twin; both get ringed.
- A wrong click costs five seconds. The clock is always running.
- Three lantern hints per scene, each with a recharge cooldown.
- Keyboard: arrows move the reticle, Enter marks, H hints, P pauses,
  Esc returns to the menu, 1–3 pick a scene.
- Finish a scene for a rating (S/A/B/C), stars, and a time bonus.

## Run it

Serve the folder with any static server, or use the bundled one:

```sh
node serve.ts   # then open http://localhost:8080
```

`main.ts` (Node 22, standard library only) hands the game in: it copies
`game/` and `screenshots/` to `/output` and writes `dossier.json` with the
vendored make.fun library.

## Art finish

Each scene is layered like a lit stage: gradient walls and skies, moonlight
spill through windows, lamp cones with drifting dust, shelf and furniture
shadows, wood grain, paper-grain speckle, and a soft vignette — all drawn
from the same code for both twins, so only the seven differences ever change.
