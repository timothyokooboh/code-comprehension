# Documentation workspace

Run from the repository root:

```sh
pnpm docs:dev
pnpm docs:build
pnpm docs:preview
```

The static site builds into `apps/docs/.vitepress/dist`. It is separate from the
runtime build and npm archive. Deploy that directory to a static host. For a
subpath deployment, set `DOCS_BASE=/code-comprehension/` when building.

Public pages live in `guide/`, `skills/`, and `index.md`. Shared navigation and
site metadata live in `.vitepress/copy.ts`; Markdown owns page content and diagram
labels. The default VitePress theme owns standard controls, search, and light/dark
switching. There are no custom interactive controls.

When editing copy, apply `docs/agents/editorial-pass.md` and check claims against
the relevant skill and implementation. Keep prompts executable, preserve limits
and conditions, and prefer an example or diagram to a long explanation. Run the
site build to catch broken internal links, then check light/dark and mobile layouts.

Hosting and a public domain are configured separately; building does not publish.
