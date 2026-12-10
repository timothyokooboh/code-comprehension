# Launch film prototype

48-second silent, seekable film. Production docs are untouched. Run from the repo root:

```sh
python3 -m http.server 4193 --bind 127.0.0.1
```

Open `http://127.0.0.1:4193/prototypes/launch-video/`. Play, pause, scrub, replay, or jump to a scene. Download video records the canvas at 1600 × 900, 30 fps; it takes 48 seconds with the tab visible. Uses MP4 when supported, WebM otherwise. No audio or external services.

This is a bespoke launch-film prototype, not a new production scene contract. Interfaces are illustrative. The attempt-matching example is grounded in `packages/cli/src/written-review/state.ts:160–167`. Scope selection, explainers, evidence references, MCQs, written answers, and active-agent review are existing features. Quiz/explainer workflows remain independently invocable.

## Choreography

| Lead / support                          | Start | Duration | Motion / relationship                                      |
| --------------------------------------- | ----- | -------- | ---------------------------------------------------------- |
| Hook / change excerpt                   | 0s    | 5s       | Headline and diff overlap; one entrance per group          |
| Scope choices / agent prompt            | 5s    | 7s       | Four cards show scope and format; prompt follows           |
| Walkthrough / attempt boundary          | 12s   | 7s       | Retake changes attempt; old feedback meets a boundary      |
| Evidence / highlighted lines            | 19s   | 6s       | Code arrives as one panel; line highlight supports reading |
| Quiz / selected and written answer      | 25s   | 9s       | Selection then typing show the two response formats        |
| Review / per-question feedback          | 34s   | 7s       | Reviewing state resolves into code-grounded feedback       |
| Product promise / four skills / install | 41s   | 7s       | Headline leads, commands overlap, installation holds       |

Canvas background, brand, and paragraph text do not drift. No animated decoration competes with reading. Reduced motion keeps the causal states and removes their entrance travel. Scrubbing is deterministic and never queues animations.

Review the retake handoff at 15s, code highlight at 20s, and answer-to-feedback cut at 36s. Those timing relationships need visual judgment; all scenes can be sought directly.
