import { createApp, defineComponent, h, ref } from 'vue';
import { BaseButton, BaseDialog } from '../src/index';

export function mount() {
  createApp(
    defineComponent({
      setup() {
        const open = ref(false);
        const visible = ref(true);
        return () =>
          h('section', [
            h(BaseButton, {}, () => 'Background action'),
            visible.value
              ? h(
                  BaseDialog,
                  {
                    open: open.value,
                    transitionName: 'viewer-content',
                    title: 'Viewer',
                    closeLabel: 'Close viewer',
                    'onUpdate:open': (value: boolean) => {
                      open.value = value;
                    },
                  },
                  {
                    trigger: ({ attributes }: { attributes: Record<string, unknown> }) =>
                      h(BaseButton, attributes, () => 'Open viewer'),
                    default: () =>
                      h(
                        BaseButton,
                        {
                          onClick: () => {
                            visible.value = false;
                          },
                        },
                        () => 'Remove viewer',
                      ),
                  },
                )
              : null,
          ]);
      },
    }),
  ).mount(document.body.appendChild(document.createElement('div')));
}
