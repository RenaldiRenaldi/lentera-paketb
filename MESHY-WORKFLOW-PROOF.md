# LENTERA PERTIWI — Meshy Workflow Proof (English)

Generated 21 December 2026 in the entrant's free Meshy account (profile
`renaldi25oktober`). Method, honestly stated: the Meshy workspace offered no
direct text-to-3D tab at the time, so each prompt went text → image
(Nano Banana, 1 image) → image-to-3D (Meshy 6 Lite) → PBR colour texture.
Cost 23 credits per asset (image 3 + model 10 + texture 10), 69 credits
total; starting balance 66, plus daily check-in +30 and task reward +15
during the session, ending balance 42 credits. No purchase, no subscription.
Asset licence on the free plan: CC BY 4.0. Assets live in the account
workspace: https://www.meshy.ai/id/workspace (three textured tiles, named by
their prompts; untextured variants also kept there). Public per-asset links
were not created because sharing would publish the assets.

## The three key AI assets (always on screen in gameplay)

1. **Lantern boat (hero)** — prompt: "carved wooden lantern boat, Javanese
   wayang batik carvings, glowing paper lantern on bow, triangular sail,
   stylized low-poly game asset, warm orange and teak brown, clean silhouette"
   Raw GLB 7.2 MB / 65,616 tris → optimized 141 KB / 5,248 tris.
   SHA-256 raw `540c564bf833d8f5074e8fab25d243855f0440f90d77948ddc09369e34e2a50f`,
   optimized `7963249a2970ae682842dbdda4a7ffb33de4250f87ec0703edae64bef5972cde`.
2. **Kala guardian statue (hazard)** — prompt: "ancient Javanese temple
   guardian Kala head, volcanic dark stone, fierce fangs, glowing red eyes,
   ornate crown carving, stylized game asset, floating head"
   Raw GLB 10 MB / 185,682 tris → optimized 142 KB / 14,854 tris.
   SHA-256 raw `5f4a765cf8989a60b89aeebfdc1874152342ff36c7baebea791b18b2b74fec41`,
   optimized `0e00442634b8643543d44baeb84ce0743ecc5ba089e8679ad0b9061fd162ae9e`.
3. **Candi bentar split gate (objective ×3)** — prompt: "candi bentar
   Balinese split temple gate, mossy grey stone, stepped silhouette, glowing
   golden runes, stylized low-poly game asset, symmetrical pair of towers"
   Raw GLB 15 MB / 235,438 tris → optimized 314 KB / 18,834 tris.
   SHA-256 raw `d37a6cce8be7530a239c4b610b82a3a80766cabf63873bb076a6e6a199a766d5`,
   optimized `c955a81cce2bce55927e071e1f6ec446ebae66fc5b2df298f9c8685d5c8898cd`.

Raw files kept in `assets-ai/`, optimized in `assets-opt/` (total 32 MB →
604 KB). Optimization: gltf-transform (simplify 8%, WebP textures 1024,
meshopt compression). Rendering: three.js GLTFLoader + MeshoptDecoder on a
transparent overlay canvas, camera matched to the 2D world projection.
Procedural code adds only detail dressing (pinisi/lancang-kuning rigging,
sails, lanterns on the boat; statue plinths; gate light pillars) plus all
props (islands, bamboo towers, joglo houses, trees, fireflies) and the full
game logic. If the GLBs fail to load, procedural stand-ins appear as a
fallback so the game never breaks.

## Evidence images in this folder

- `qa-visual-v4.png` — gameplay with all three Meshy assets in frame
  (boat centre, Kala statues on stone islets, candi bentar gates).
- `qa-ship-zoom.png` — hero boat close-up.
- `qa-glb-gate.png` — candi bentar gate close-up.
- `cover-paketb4.png` — current entry cover (1920×1080).
- Demo video: https://youtu.be/lGqhgc6TYqs (69 s, paketB4 gameplay).

Honest gap: screenshots of the Meshy prompt/result/download pages were not
captured during generation; the account workspace tiles (named by prompt,
dated 21 Dec 2026) plus the raw GLB files and hashes above are the proof
available. Capture workspace screenshots before submitting if the entry form
asks for workflow images.
