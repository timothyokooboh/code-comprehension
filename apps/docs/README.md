# Documentation workspace

Run from the repository root:

```sh
pnpm docs:dev
pnpm docs:build
pnpm docs:preview
pnpm docs:test
```

The static site builds into `apps/docs/.vitepress/dist`. It is separate from the
runtime build and npm archive. Deploy that directory to a static host. For a
subpath deployment, set `DOCS_BASE=/code-comprehension/` when building.

Public pages live in `guide/`, `skills/`, and `index.md`. Shared navigation and
site metadata live in `.vitepress/copy.ts`; Markdown owns page content and diagram
labels. The default VitePress theme owns standard controls, search, and light/dark
switching. Demo embeds load a separate static build of the production quiz and explainer
components from `apps/web/demos`. The docs dev/build commands rebuild those assets.
The homepage uses the approved 48-second MP4 and poster in `public/media`, with
native video controls and a collapsible text transcript. It is separate from the
interactive demos on skill pages.

Demo copy lives in `.vitepress/demo-copy.ts`; sample content lives in the demo JSON
files. Update captured snippets and commit links when changing that content.
The fixed MCQ demo makes no runtime API calls; it does not offer written review.

When editing copy, apply `docs/agents/editorial-pass.md` and check claims against
the relevant skill and implementation. Keep prompts executable, preserve limits
and conditions, and prefer an example or diagram to a long explanation. Run the
site build to catch broken internal links, then check light/dark and mobile layouts.

Vercel uses the repository-root `vercel.json` to install workspace dependencies,
run `pnpm docs:build`, and serve `apps/docs/.vitepress/dist`. Keep the Vercel
project root at the repository root so the demo build can access shared packages.
Clean URLs let guide links resolve without `.html`. Building locally does not publish.
