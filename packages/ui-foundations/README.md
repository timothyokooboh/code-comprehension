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

Import `@code-comprehension/ui-foundations/primitives.css` after Tailwind to opt into
the Brand, Neutral, Critical, Success, and Warning scales (100–900). These register
utilities such as `bg-brand-500` and variables such as `--color-neutral-900`.
`src/primitives.json` records the source IDs and rounded sRGB hex values from the
Primitives collection, Desktop mode. Testing is excluded. These additive tokens
do not replace application semantic colours until a design is approved.
