# Primitives UI exploration

Run from the repository root:

```sh
pnpm --filter @code-comprehension/web exec vite --config prototypes/primitives/vite.config.ts
```

Open http://127.0.0.1:4180. Choose Studio, Focus, or Workbench with the bottom
picker or keys 1–3. Switch between Quiz and Explainer at the top. Variant/surface
selection is encoded in the URL. R remounts the current surface.

This imports the additive Figma palette from ui-foundations. Semantic mappings,
layout overrides, and picker styles exist only here. Production entry points do
not import the prototype. Sample MCQs use production scoring and code-reference
modals; the explainer uses the production Motion Canvas player. Written agent
review is not connected. The prototype uses the docs sample content.

The Primitives source IDs and values are recorded in ui-foundations/src/primitives.json.
Light backgrounds are intentional: the Figma collection provides a Desktop mode,
not a separate dark palette. No Testing variables are included.
