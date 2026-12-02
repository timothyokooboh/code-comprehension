# Explainer scene library study

Run `node apps/web/node_modules/vite/bin/vite.js prototypes/scene-library --host 127.0.0.1 --port 5183 --strictPort` from the repo root.

An isolated 36-second silent walkthrough. The three chapter buttons seek through one connected explanation, not alternative designs. Play/pause, replay and scrubbing share the entire visual timeline. Source links identify the supporting code. No quiz is generated, validated or saved by this demo.

- Code walkthrough: exact bank.ts lines 25–28, progressively highlighted. The excerpt shows the captured bank; writing it occurs later in the same function.
- Validation repair: illustrative JSON excerpt, not a complete quiz. An unknown option ID is repaired; structural validity is explicitly separate from factual correctness.
- Sampling: twelve illustrative IDs, four per sitting. First draw Q01/Q04/Q07/Q10; retake Q02/Q05/Q08/Q11. Cards return to their bank positions before replacements enter. Real selection is random and considers scope/type coverage; this is a deterministic visual example.

## Motion timeline

| Element | Role | Starts | Duration | Relationship |
| --- | --- | --- | --- | --- |
| Caption words | Lead | Each reading beat | 240ms per word, shortening gaps | Introduce the behaviour |
| Code highlight | Support | 0s, 4s, 7s | Instant | Follow execution order |
| Validation state | Support | 14s and 18s | Instant | Error then correction |
| Selected questions | Support | 26s | 650ms with short stagger | Move into the sitting |
| Previous selection | Support | 31s | 500ms | Return before fresh selection |
| Fresh questions | Support | 31.3s | 650ms | Slight overlap with return |
| Caption exit | Lead | Last 240ms of each beat | 240ms | Leave together |

Editor containers, tray, backgrounds and controls remain still so their positions serve as anchors. Reduced motion shows complete captions and discrete card states. Hidden tabs pause playback. Mobile scales only the fixed illustration board; controls and captions remain normally sized.

Feel-check the handoff at 18s and retake at 31s. This is DOM-based motion exploration, not yet a new production Motion Canvas contract.
