# Browser design system

## Ownership

`ui-foundations` is the token source. Its CSS exports semantic colours, typography,
spacing, radius, shadow, focus, motion and renderer values. Both app and library
use those names directly; the old short colour aliases have been removed.

`ui-lib` owns reusable controls and their accessibility/interaction contracts.
UI SDK imports belong here. The app owns assessment/review/speech state, evidence
rendering, playback timing, and page layout. Application-owned copy comes from
catalogs and reaches primitives via props/slots; generated learning content stays data.

## Inventory

| Control                    | Contract / supported treatment                                                                                                                                                    |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| BaseButton                 | Native click event, explicit form type, disabled, focus(); primary, neutral, secondary, panel, outline, surface, muted, inverse, light, bare; icon/round/compact and opt-in press |
| BaseField                  | Label, help, error; SDK connects control accessibility                                                                                                                            |
| BaseTextarea               | String model, native attributes, fixed compact height, optional accessory spacing, focusEnd()                                                                                     |
| BaseRadioGroup / BaseRadio | Controlled single value, one keyboard group, named options                                                                                                                        |
| BaseCheckbox               | Controlled boolean, named/value form participation                                                                                                                                |
| BaseChoice                 | Labelled option surface; neutral, selected, correct, incorrect                                                                                                                    |
| BaseDialog                 | Controlled open, title/description, trigger attributes, close label; wide/inset; content-only transitions                                                                         |
| BaseSelect                 | String model, labelled options, disabled; native-style trigger focus                                                                                                              |
| BaseSlider                 | Numeric model, explicit min/max/step, accessible label, disabled                                                                                                                  |

There is no BaseInput: the application has no production text-input consumer.
Details and examples live in the package READMEs.

## CSS and SDK

The browser entry imports its stylesheet before the root Vue component. That
stylesheet establishes `ui-sdk, theme, base, components, utilities` layer order,
imports Tailwind's reset once, imports foundations once, and explicitly scans the
library source. The library adds component-layer styles, never another reset.
Vite bundles imported component CSS into the distributed browser assets.

Before adding a control, read the installed UI SDK guide and component documentation
listed in AGENTS.md. Extend the shared contract for an existing consumer, with
interaction tests at its public boundary; avoid app overrides of primitive chrome.
Prefer static utility names and foundation variables. Keep SDK versions pinned
together and its APIs out of app components.

Application templates use Tailwind for ordinary layout and presentation, including
responsive and conditional states. Foundation theme tokens provide utilities such
as `bg-accent-soft`, `text-muted`, and `rounded-panel`. Component classes retained
for tests or DOM hooks do not need corresponding CSS rules.

Scoped CSS remains for highlighted code emitted as HTML, the canvas inserted by
Motion Canvas, native progress-bar parts, and specialised motion. The application
stylesheet owns document defaults, focus rules, the Mermaid measurement surface,
and View Transition pseudo-elements. Shared control defaults remain in `ui-lib`'s
component layer so application utilities can override layout without changing the
control's interaction contract.

## Canvas bridge

`apps/web/src/modules/explainer/theme.ts` reads computed foundation tokens once when a
player mounts. It passes an immutable theme into the renderer, scene, nodes, demos,
and flow edges. Frames never call getComputedStyle, and there is no second hardcoded
palette. A theme change takes effect when the player is recreated.

## Intentional application-owned visuals

Page grids, breakpoints, content widths and spacing remain with their views.
The logo and recovery illustration retain SVG geometry. Recording wave geometry,
question-index layout and review-spinner geometry are domain visuals; their colours,
radii, shadows and motion settings use foundations. Code syntax/highlight colours
and the explainer's deliberate palette have their own semantic tokens. Motion Canvas
scene coordinates, line widths, timing dictated by learning content, and node layout
stay with the renderer; typography and node radii come from tokens.

## Distribution

The CLI ships prebuilt browser HTML, JS and CSS. Its npm archive requires no Vue,
Tailwind, UI SDK, source workspace, or internal package resolution in the consuming
project. Build/typecheck and browser regressions cover the workspace; verify the
packed CLI from a separate directory before release, including loaded asset requests,
button styles, quiz submission and explainer playback.
