# Experiment refresh — 2026-12-01

- **Premise:** The existing public gallery presents generated stills for authored opening plans. The separate Odyssey-3 Flash lighthouse preview used a first frame and brief, not the full rules. The gallery itself is not a live simulation. No material was added to the gallery.
- **Worldstage:** The public benchmark uses wide and shoreline camera coverage of the same saved performance. No benchmark media or studio source changed.
- **Dry Run Dungeon:** The browser experiment uses the static production snapshot of `f8a6536714a91b4ba9d209de966504415701de78`. The legend now explains the marked trust cutoff, fading predictions past it and the per-run strip. The P4 results remain a recorded benchmark, separate from the visitor's session. The same pretrained P4 weights are shipped byte-for-byte.

The snapshot follows the [previous refresh's packaging boundary](2026-11-07-dungeon-p5-refresh.md): prerendered HTML, compiled browser assets (no sourcemaps or raw worker TypeScript), the three TF.js WASM files, and the approved P4 binary. Only URL namespace mapping and the existing shared typography links modify the generated output. `src/portfolio/source-manifest.json` records hashes and origin commit.

The site captures are from the same packaged runtime in production-mode Chromium: seed 1003, horizon 25, 24 candidate runs, with 18 of 25 steps trusted in the chosen path in this frame. The homepage image is the full 1200 × 1480 capture; the landing-page hero crops the two boards and trust strip without altering the pixels apart from WebP encoding. This is one illustrative session, not a benchmark measurement.
