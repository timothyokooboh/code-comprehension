# Code quality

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
