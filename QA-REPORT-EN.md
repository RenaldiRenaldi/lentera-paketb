# LENTERA PERTIWI — Full-Run QA Report (21 Dec 2026, English)

Method: played the game myself with an automated helmsman driving the real
game logic (frame-stepped, same update code as keyboard/touch input), plus a
real-time keyboard run, code review, and headless Chromium screenshots.
GLB overlay verified loading (`__aiReady=true`, 7 objects). No page errors.

## Full runs
- Before fix: 3/3 runs LOST by timeout, stuck forever at the first gate
  island edge after delivering gate 1 (see defect 1).
- After fix: 3/3 runs WON in 38.5 / 43.5 / 50.9 game-seconds of the 180 s
  limit, scores 4650–4770, 3 lives intact, gates at ~11–15 s, ~24–34 s,
  ~39–51 s. Recorded demo run: WIN, score 4970.
- Timeout lose path verified (idle 180 s → lose). Kala fire-zone hit
  verified (entered zone, lost 1 life at the 4.4 s burst). Pause/mute/
  language toggles smoke-tested in the real-time run.

## Defects found and FIXED
1. **CRITICAL soft-lock**: fireflies could spawn inside islands, unreachable
   (catch radius 2.6 < island guard radius ~5.2). Chasing one pinned the
   boat on the island edge forever; 3/3 runs timed out after gate 1.
   Fix: `spawnFly()` rejects points inside any island ellipse (expanded).
2. Mute button label was hardcoded Indonesian; now follows EN/ID toggle.
3. Space/Enter restart could double-trigger via the focused Start/Play
   Again button; buttons now blur after click.
4. Performance: off-screen water ripples culled, canvas DPR capped 1.5,
   three.js pixel ratio capped 1.25, HUD DOM writes throttled to ~8/s.
   (Headless swiftshader still only ~1–2 FPS at 1280×720 — software
   rendering, not representative of a real GPU; real-device FPS unmeasured.)

## Defects / weaknesses still open (honest)
1. **Too easy for a perfect helmsman**: bot wins in ~40–50 s of 180 s and
   Kala zones never hit it. Human touch/keyboard play will be slower, but
   the timer is generous; consider 120–150 s or faster Kala cycles after
   Rey's human playtest.
2. Real-device (phone/GPU) FPS and touch feel unmeasured; only headless
   swiftshader + frame-stepped logic tested.
3. Demo video is frame-stepped capture (4 fps source, upscaled 854→1280,
   no audio, DOM HUD pills not in frame; minimap/deliver label are canvas
   and visible). A real-time capture on a real GPU would look smoother.
4. Cover reuses the v4 gameplay screenshot (HUD objective pill visible);
   a clean staged hero shot would be stronger.
5. Meshy workspace prompt/result/download screenshots were not captured
   during generation (see MESHY-WORKFLOW-PROOF.md honest gap).
6. Procedural fallback boat (if GLBs fail, e.g. `file://`) is still the
   plain orange shape; the public link serves over HTTPS so GLBs load.
7. Firefly respawn uses a 900 ms timer that can land in a restarted run
   (cosmetic only).
8. QA hooks (`window.__game`, `__step`) ship in the public build; harmless
   but a judge viewing source will see them.

## Deliverables
- Playable public link: https://renaldirenaldi.github.io/lentera-paketb/?v=paketB4
  (GitHub Pages, verified HTTP 200 for page and GLB assets; repo
  RenaldiRenaldi/lentera-paketb). Submitted to Meshy Z-Axis Awards, in review.
- `cover-paketb4.png` 1920×1080 (current cover).
- Demo video https://youtu.be/lGqhgc6TYqs — 69 s paketB4 gameplay.
- `MESHY-WORKFLOW-PROOF.md` — prompts, credits, hashes, optimization.
- Screenshots: `qa-menu-v4.png`, `qa-visual-v4.png`, `qa-end-v4.png`.
