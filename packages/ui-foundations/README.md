# UI foundations

This internal CSS-only package owns semantic colour, typography, spacing, radius,
shadow, focus, and motion tokens. Tailwind v4's `@theme` exposes theme values to
utilities; `:root` holds interaction and renderer settings. New semantic values belong here rather than in
individual components.

Import `@code-comprehension/ui-foundations/style.css` once from the application's
CSS entry (imported before the root Vue component), after `@import "tailwindcss"`. Foundations contains no reset, component
rules, or JavaScript. The app owns Tailwind's one reset and source scanning; both
app styles and `ui-lib` consume these tokens. Use the same entry for standalone
component previews. Tokens are included in the built browser CSS, with no runtime
installation in a consuming project's application.

## Figma primitive palette

The main `style.css` entry includes `primitives.css` and maps semantic tokens to the
approved Workbench palette. Import `primitives.css` alone when you only need the Brand, Neutral, Critical, Success, and Warning scales (100–900). These register
utilities such as `bg-brand-500` and variables such as `--color-neutral-900`.
`src/shared/primitives.json` records the source IDs and rounded sRGB hex values from the
Primitives collection, Desktop mode. Testing is excluded. The same semantic mappings reach browser controls, code evidence, and the explainer renderer.
