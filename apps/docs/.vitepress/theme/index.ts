import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import { h } from 'vue';
import ProductDemo from '../components/ProductDemo.vue';
import { copy } from '../copy';
import './style.css';

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'home-hero-info-before': () => h('p', { class: 'hero-label' }, copy.heroLabel),
      'home-hero-image': () => h(ProductDemo, { kind: 'explainer', hero: true }),
    }),
  enhanceApp({ app }) {
    app.component('ProductDemo', ProductDemo);
  },
} satisfies Theme;
