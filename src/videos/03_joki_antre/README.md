# 03_joki_antre — "Antrean Bayaran" (fiksi, ±59,5 s, timing PERKIRAAN)
Script `script.txt`, plan `LEMBAR.md`. Timing is estimated (`estimate_timeline.py`, 6.2 syllables/s); replace with the real voice:
`python3 src/engine/tools/timeline.py script.txt words.json <voice.wav> timeline.ts`, then set `AUDIO.voice` in `set.tsx`.

## Run (on your own computer)
1. `npm install`  2. `npm run gates:joki`  3. Final render in HD mode: set `VIDEO=03_joki_antre` and `--props='{"exp":"hd"}'`
   (`REMOTION_LOOK=lite|full`), then `npm run qc` on the result and `npm run audio` to set -14 LUFS.

## Not verified (written without a render)
Compile, gates and render were NOT run (no node_modules / browser where this was written). Things to eyeball first: cart and canopy scale,
`Crowd` figure size next to full characters, ruko sign legibility at 1080p, the whip edits (setup, mech, rival, twist), whether the 30-person queue reads in the pull-back.
