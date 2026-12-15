# Code quality

## Local checks

Use Node.js 24.13.0+ for repository tooling. The published runtime supports Node.js
18.20.0+; archive compatibility tests exercise it separately from the test runner.

Run `pnpm install` to install dependencies and enable Husky. Before each commit,
lint-staged fixes lint and formatting issues in staged files. CI checks the whole
maintained codebase, so local hooks are a convenience rather than the merge gate.

- `pnpm lint` checks JavaScript, TypeScript, and Vue code.
- `pnpm format` applies Prettier; `pnpm format:check` checks without editing.
- `pnpm typecheck` checks shared packages, the CLI, and the browser UI.
- `pnpm test` builds the runtime and runs integration and browser tests.
- `pnpm docs:test` builds the docs and checks both interactive demos.

Work on a feature branch and open a PR. The `Quality checks` workflow runs on PRs
and pushes to `main`; it must pass before merging. Imported agent skills, generated
files, and build output are excluded from lint/format checks.
After editing shared skill references, run `pnpm sync:skill-references`.

Apply these standards in each implementation ticket and review; do not defer them
to a cleanup ticket.

- Keep functions, components, and scripts focused on one responsibility. Extract
  substantial work behind an interface that hides its implementation, rather than
  moving a large block unchanged or creating forwarding-only wrappers.
- Let root Vue components compose the screen. Keep request mechanics in API
  modules and lifecycle-owned reactive workflows in focused composables.
- Lifecycle hooks should register named operations (for example, `onMounted(connect)`)
  rather than contain request, validation, state, and presentation logic inline.
- Represent connection/workflow state independently from its display text. Derive
  messages and accessibility roles from that state; avoid redundant state flags.
- Use `ref` for ordinary primitive state. Use `shallowRef` when shallow semantics
  are intentional, such as opaque instances or large immutable structures.
- Follow the user-facing text rules in `AGENTS.md` when adding or reviewing copy,
  including HTML metadata and CLI output. Additional locales and generated-question
  language support require an explicit product decision.
- Own cancellation and cleanup beside the asynchronous workflow that creates it.
- Test observable behaviour through the agreed public boundaries. Preserve the
  success and failure cases when restructuring implementation.

## Whitespace and reading flow

Use a single blank line after imports, between functions, and around substantial
multiline declarations. Separate setup from a return value and distinct steps in
longer functions. Keep closely related short declarations together.

In Vue files, separate the script, template, and style blocks. Use blank lines
between logical template sections and CSS rules. Preserve whitespace inside text,
inline elements, code samples, and other whitespace-sensitive content.

Prettier handles indentation and wrapping and preserves intentional blank lines;
it does not decide where logical groups begin. Add those separations while writing
or reviewing code, then run `pnpm format`.

## Shared browser UI

- Use `packages/ui-foundations` for semantic design tokens and `packages/ui-lib`
  for reusable controls. Application components own feature layout and behaviour.
- Use `BaseButton` for buttons, including icon controls; pass catalog-backed text
  and accessible names. Add a shared variant when a new visual treatment is needed
  instead of duplicating button styles in the app.
- Keep UI SDK imports inside `ui-lib`. Before changing a component, read its
  installed SDK documentation as described in `packages/ui-lib/README.md`.
- The app CSS entry imports Tailwind and foundations once and scans `ui-lib` sources.
  See the two package READMEs for import ownership and public contracts.
- Reuse the answer, dialog, select and slider primitives as well as buttons. See
  `docs/ui-system.md` for the inventory, extension rules, renderer token bridge and
  intentional application-owned visual exceptions.
- Prefer Tailwind utilities for application layout, spacing, typography, colours,
  and responsive states. Use semantic foundation tokens rather than duplicating
  colour values. Remove equivalent scoped declarations when migrating a rule;
  unlayered CSS takes precedence over utilities.
- Keep focused CSS for generated markup, native pseudo-elements, and specialised
  motion where it is clearer than utility selectors. Preserve existing dimensions,
  line heights, breakpoints, focus states, and reduced-motion behaviour during a
  styling migration. Compare desktop and mobile rendering as well as interactions.

## Source layout

Keep feature-owned code under `src/modules/<feature>/`. Put validation schemas in
`schemas.ts`, types (including schema-inferred types) in `types.ts`, and named
constants in `constants.ts`. This includes settings, limits, identifiers, lookup
tables, injection keys, and fixed paths, even when only one file uses them.
Runtime state, function results, and function implementations stay with their
behavior; message catalogs and schema definitions keep their dedicated files. Use type-only schema imports for inferred types. Keep
schema composition and refinement helpers beside the schemas. Put cross-module
types and constants in `src/shared/types.ts` and `src/shared/constants.ts` when
they have shared ownership. Keep `schemas.ts`, `types.ts`, and `constants.ts` at the module
root, with at most one of each per module. Subdirectories import from those files
instead of defining their own. Create only the files the module needs. Declare and export all named types and
interfaces from `types.ts`, including types used by a single implementation file.
Implementation files import those types directly; package entry points may
re-export them. Keep UI library components, CSS, `types.ts`, and `constants.ts` directly in
`packages/ui-lib/src/`, without a redundant `shared/` directory.
Components, composables, API clients, and storage belong beside the feature they serve. Keep cross-feature code under `src/shared/`.
App bootstrapping and package public entry points stay at the source root.

Reuse shared package contracts rather than copying schemas into consuming apps.
Packages containing only shared controls or design tokens need no empty feature
modules. VitePress keeps its framework-required `.vitepress/` entry structure.

## Releasing the runtime

The CLI build records exact bundled libraries in `dist/runtime-dependencies.json`.
Quality audits those versions and tests the tarball with offline installs.
Review dependency changes and third-party notices before release.

Configure npm trusted publishing for `@inspiretim_24/code-comprehension` once.
Select the GitHub repository `timothyokooboh/code-comprehension`, workflow `publish.yml`
and environment `npm`. Leave direct publishing and dist-tag management unchecked.
Restrict that environment to main and require a release reviewer in GitHub.
This workflow needs no saved npm token.

1. Merge the runtime version change. Wait for Quality on main to pass.
2. Run **Stage verified runtime** from main with the exact version (e.g. `0.1.10`).
   Approve the GitHub deployment to stage the archive tested on that commit.
   If the artifact expired, rerun the push checks for that commit first.
3. Open **Staged Packages** on npm. Review the package, version and archive,
   then approve with two-factor authentication to make the release public.
4. Verify the published package, integrity and provenance on npm. Then update the
   pinned runtime and matching skill instructions together. Keep active sessions
   on their original runtime until they finish.
