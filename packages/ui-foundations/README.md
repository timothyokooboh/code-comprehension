# UI foundations

This internal CSS-only package owns semantic colour, typography, spacing, radius,
shadow, focus, and motion tokens. Tailwind v4's `@theme` exposes theme values to
utilities; `:root` holds interaction settings and compatibility aliases for the
app's existing CSS variables. New semantic values belong here rather than in
individual components.

Import `@code-comprehension/ui-foundations/style.css` once from the application's
CSS entry (imported before the root Vue component), after `@import "tailwindcss"`. Foundations contains no reset, component
rules, or JavaScript. The app owns Tailwind's one reset and source scanning; both
app styles and `ui-lib` consume these tokens. Use the same entry for standalone
component previews. Tokens are included in the built browser CSS, with no runtime
installation in a consuming project's application.
