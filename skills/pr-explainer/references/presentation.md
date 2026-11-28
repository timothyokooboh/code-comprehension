<!-- Generated from docs/agents/explainer-presentation.md by scripts/sync-skill-references.mjs. -->

# Presentation contract

Write one JSON object, with no extra fields or executable code:

```json
{
  "schemaVersion": 1,
  "id": "pr-walkthrough",
  "type": "product",
  "title": "A brief description of the actual change",
  "scope": ["Affected module"],
  "snapshot": { "revision": "COPY_PREPARATION_HEAD", "capturedAt": "COPY_PREPARATION_TIMESTAMP", "includesUncommitted": false },
  "scenes": [{
    "id": "changed-behaviour",
    "title": "What happens now",
    "nodes": [{ "id": "entry", "label": "Actual entry point" }, { "id": "result", "label": "Actual outcome" }],
    "edges": [{ "from": "entry", "to": "result" }],
    "beats": [{ "text": "Replace with a concise, evidence-grounded explanation.", "durationSeconds": 4, "activeNodes": ["entry", "result"] }],
    "references": [{ "path": "src/actual-file.ts", "line": 1 }]
  }],
  "companion": {
    "paragraphs": ["Replace with concise, self-contained prose about the actual change."],
    "references": [{ "path": "src/actual-file.ts", "line": 1 }],
    "diagram": { "format": "mermaid", "source": "flowchart LR\n Entry --> Result" }
  }
}
```

The example is a shape, not content to copy. Replace placeholders and copy the
complete `snapshot` from preparation. Product scope labels also come from preparation;
PR scope labels describe the actual affected areas. For a PR explainer use
`type: "pr"` and add the complete prepared `comparison` object. Product explainers
use `type: "product"` and omit comparison. Preserve prepared booleans and timestamps.
Choose real, repository-relative references. Never represent an inferred intent or
unexecuted test as a verified fact.

Limits enforced by the runtime:
- IDs: 1–64 letters/numbers/underscores/hyphens; scene and node IDs are unique.
- Overall title: 120 characters; scope: 1–12 labels, up to 120 characters each.
- Scenes: 1–24; scene title: up to 80 characters.
- Nodes per scene: 1–4, labels up to 36 characters. Edges: 0–6, referencing distinct
  existing nodes in that scene. Empty edges are valid for a simple single-node change.
- Beats per scene: 1–3; text up to 120 characters; each duration 2–30 seconds.
  `activeNodes` references existing scene nodes without duplicates. Match reading time
  to complexity. Discrete scene changes add no hidden transition duration.
- Every scene and companion: 1–32 references, relative path up to 512 characters and
  optional positive line number. No absolute paths or parent traversal.
- Companion: 1–12 nonempty paragraphs, combined at most 500 whitespace-separated
  words. Optional Mermaid source up to 8,000 characters; include it only when useful.
- Whole file: at most 256 KiB; combined duration at most 180 seconds.

The renderer owns layout and controls. Author only text, nodes, edges, reading times,
highlights, optional demo states and directed flows, evidence, and optional Mermaid. No HTML, scripts, remote assets, audio,
model downloads, or animation source files are needed.

## Show the behaviour

Prefer a concrete input → action → outcome over a paragraph describing a module.
Use short captions to explain why the visible change matters. Keep nodes stable
across beats so the viewer can follow the flow. Use diagrams alone for backend
boundaries; use a UI demo when the code has a relevant user-facing workflow.
Choose a few seconds per beat based on how much the viewer must read. The 180-second
limit is a ceiling, not a target. Playback is fully silent.

A scene can include `demo: { "nodeId": "browser", "title": "Actual UI task" }`.
The node must exist in that scene. The renderer shows it as a simplified UI window
alongside the other nodes. Every beat in that scene must then include a complete
`demo` state:

```json
{
  "text": "The submitted answer waits for an active reviewer.",
  "durationSeconds": 5,
  "activeNodes": ["runtime"],
  "activeEdges": [{ "from": "browser", "to": "runtime" }],
  "demo": {
    "body": "A concrete sample input grounded in the selected code.",
    "action": "Reviewing your explanation…"
  }
}
```

On a later beat, add `demo.result` to replace the input with its visible outcome.
Each beat is a complete state, so seeking never depends on earlier playback.
Demo limits: title 60 characters, body 160, optional action 36, optional result 100.
Use plain text only. Illustrate real behaviour with representative sample data;
never imply the demonstration executes the real application. Cite the implementation
in the scene references. Omit demos entirely when a diagram explains the behaviour better.

Optional `activeEdges` selects up to six existing directed edges in that scene.
Only select a flow when the cited code supports it; direction and sequence matter.
Edges selected in one beat animate together. Use separate beats for ordered steps.
Reduced-motion playback keeps edge highlights and removes travelling markers.
Animations fit inside the beat duration and add no extra time.

## Code evidence

For each reference, prefer a focused `line` and optional inclusive `endLine`, plus
an optional `description` (up to 160 characters) explaining what the code supports.
Example: `{ "path": "src/review.ts", "line": 24, "endLine": 32,
"description": "Rejects feedback from an earlier attempt." }`.
Check ranges against the captured source. Use small ranges; the viewer captures at
most 40 selected lines plus surrounding context. A path without a line shows an
opening excerpt rather than guessing where the relevant implementation lives.

Author references only. The runtime extracts the real source into session snapshots;
never author `codeEvidence` or paste generated code into a reference. These snapshots
remain fixed while the viewer is open. GitHub links are shown only when the captured
file matches the captured commit and that commit is reachable from an advertised
GitHub origin ref. Offline, unpublished, and locally modified code still has local
snippets when readable. Missing/unsafe files or invalid ranges show an unavailable
state rather than unrelated code.
