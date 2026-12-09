import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import { h } from 'vue';
import ProductDemo from '../components/ProductDemo.vue';
import './style.css';

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, {
    'home-hero-image': () => h(ProductDemo, { kind: 'explainer', hero: true }),
  }),
  enhanceApp({ app }) { app.component('ProductDemo', ProductDemo); },
} satisfies Theme;
