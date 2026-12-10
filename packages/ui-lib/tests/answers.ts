import { createApp, defineComponent, h, ref } from 'vue';
import { BaseField, BaseTextarea, BaseButton } from '../src/index';

export function mount() {
  createApp(
    defineComponent({
      setup() {
        const answer = ref('');
        const error = ref('');
        const readonly = ref(false);
        return () =>
          h('section', [
            h(
              BaseField,
              { label: 'Response', help: 'Explain your reasoning', error: error.value },
              () =>
                h(BaseTextarea, {
                  modelValue: answer.value,
                  maxlength: 12,
                  readonly: readonly.value,
                  'onUpdate:modelValue': (value: string) => {
                    answer.value = value;
                  },
                }),
            ),
            h(
              BaseButton,
              {
                onClick: () => {
                  error.value = 'More context needed';
                },
              },
              () => 'Show error',
            ),
            h(
              BaseButton,
              {
                onClick: () => {
                  readonly.value = true;
                },
              },
              () => 'Lock',
            ),
          ]);
      },
    }),
  ).mount(document.body.appendChild(document.createElement('div')));
}
