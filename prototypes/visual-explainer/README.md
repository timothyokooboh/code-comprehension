# Visual explainer experiment

Run `node apps/web/node_modules/vite/bin/vite.js prototypes/visual-explainer --host 127.0.0.1 --port 5179 --strictPort` from the repository root.

Open http://127.0.0.1:5179 and press Play. Background music is optional and off by default. This is an illustrative, deterministic demo, not a connected quiz or an exported video. It explores UI demonstration and a continuous seekable timeline before changing the production Motion Canvas renderer.

Music is an original Web Audio sine-chord sequence. No recordings, models, services, or additional packages are needed. Playback pauses when the tab becomes hidden. Reduced motion displays the full sample answer and avoids travelling markers.
