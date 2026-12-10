import { createApp, defineComponent, h, ref } from 'vue';
import { BaseButton, BaseSelect, BaseSlider } from '../src/index';
export function mount() {
  createApp(
    defineComponent({
      setup() {
        const value = ref(0.5);
        const selection = ref('first');
        const disabled = ref(false);
        return () =>
          h('section', [
            h(BaseSelect, {
              label: 'Chapter',
              modelValue: selection.value,
              disabled: disabled.value,
              options: [
                { value: 'first', label: 'First' },
                { value: 'last', label: 'Last' },
              ],
              'onUpdate:modelValue': (next: string) => {
                selection.value = next;
              },
            }),
            h(BaseSlider, {
              label: 'Position',
              modelValue: value.value,
              min: 0,
              max: 2,
              step: 0.1,
              disabled: disabled.value,
              'onUpdate:modelValue': (next: number) => {
                value.value = next;
              },
            }),
            h(
              BaseButton,
              {
                onClick: () => {
                  disabled.value = true;
                },
              },
              () => 'Disable controls',
            ),
          ]);
      },
    }),
  ).mount(document.body.appendChild(document.createElement('div')));
}
