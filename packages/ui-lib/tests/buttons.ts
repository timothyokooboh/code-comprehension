import { createApp, defineComponent, h, ref } from 'vue';
import { BaseButton } from '../src/index';

export function mount() {
  createApp(
    defineComponent({
      setup() {
        const submissions = ref(0);
        const clicks = ref<number[]>([]);
        return () =>
          h(
            'form',
            {
              onSubmit: (event: Event) => {
                event.preventDefault();
                submissions.value++;
              },
            },
            [
              h(
                BaseButton,
                { onClick: (event: MouseEvent) => clicks.value.push(event.detail) },
                () => 'Action',
              ),
              h(BaseButton, { type: 'submit' }, () => 'Submit'),
              h(
                BaseButton,
                { disabled: true, onClick: () => clicks.value.push(99) },
                () => 'Disabled',
              ),
              h('output', { 'aria-label': 'Clicks' }, clicks.value.join(',')),
              h('output', { 'aria-label': 'Submissions' }, String(submissions.value)),
            ],
          );
      },
    }),
  ).mount(document.body.appendChild(document.createElement('div')));
}
