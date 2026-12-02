# UI library

`BaseButton` owns button presentation and native interaction through UI SDK. Use it
for application buttons; pass catalog-backed copy in the slot and accessible
labels through attributes. Feature actions, loading state, dialogs, speech, and
assessment data stay in the app.

```vue
<BaseButton type="submit" variant="primary" :disabled="saving">
  {{ messages.save }}
</BaseButton>
<BaseButton icon :aria-label="messages.close" @click="close">
  <CloseIcon aria-hidden="true" />
</BaseButton>
```

- The default type is `button`; set `submit` or `reset` explicitly for forms.
- `click` emits the original `MouseEvent`, including `detail` and cancellation.
  Native keyboard activation therefore remains distinguishable from pointer clicks.
- The exposed `ButtonHandle.focus(options?)` restores focus without exposing SDK
  instances. Standard attributes, classes, styles, and other native listeners reach
  the button. Pass layout classes at the call site, not replacement button skins.
- Disabled buttons use native disabled semantics. The app explicitly controls
  asynchronous pending/disabled state: emitting an event does not adopt a parent's
  returned Promise. No SDK-owned loading announcement is introduced.
- Variants preserve the existing primary, neutral, secondary, panel, outline,
  surface, muted, inverse, light, and bare treatments. `icon`, `round`, and `compact` cover the
  existing square/round icon controls; `press` enables the recovery and dictation actions’ press
  feedback. All motion respects reduced-motion preferences; icon-only content needs an accessible name.

The app imports its CSS entry before its root component, establishing Tailwind’s
layer order before component CSS. That entry imports
`@code-comprehension/ui-foundations/style.css` after Tailwind once.
The library consumes its variables and adds component styles in `@layer components`,
so app layout utilities can override layout. The app's explicit Tailwind `@source`
includes this package; library utility names are static. The library has no reset,
application message catalog, or domain dependency.

UI SDK's Vue and core versions are pinned together. Before changing their usage,
read the installed Vue package's `docs/llms.txt`, the relevant component page,
`docs/rendering.md`, and relevant headings in `docs/core.md`. Import SDK components
only here, so an SDK upgrade does not change application contracts.

## Answer controls

`BaseRadioGroup` owns the single-selection keyboard group and exposes a string
`modelValue`; `BaseRadio` supplies each value. `BaseCheckbox` exposes a boolean
`modelValue`. `BaseChoice` supplies the labelled option surface with neutral,
selected, correct, or incorrect tone; the app decides which tone and feedback apply.
`BaseField` connects a label, help, and error to its SDK control. `BaseTextarea`
exposes a string model and `focusEnd()` for caret restoration, plus native attributes
such as maxlength and placeholder. Its optional accessory space accommodates app
controls without moving speech or recording state into the library.

## Dialogs

`BaseDialog` takes controlled `open`, title/description and a catalog-backed close
label. Its trigger slot supplies DOM accessibility attributes and a click handler;
bind these to `BaseButton`. The SDK exclusively owns focus trapping/restoration,
Escape, inertness and scroll locking. The library serialises pointer-triggered
View Transitions, with immediate keyboard/reduced-motion paths and disposal
cancellation. The content slot and optional title/eyebrow slots keep feature
rendering outside the library. `wide` and `inset` support the two existing viewers.
The exported transition coordinator also lets page transitions interrupt overlays
without competing document snapshots.

## Playback inputs

`BaseSelect` exposes a string model, labelled options and disabled state. Its popup
owns keyboard selection and focus; callers supply catalogue or generated labels.
`BaseSlider` exposes a numeric model, explicit bounds/step, label and disabled state.
The SDK's native range input remains its focus and screen-reader target. Neither
control owns timeline or playback state; the player applies their value updates.
