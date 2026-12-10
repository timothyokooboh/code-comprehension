import { defineConfig } from 'vitepress';
import { copy } from './copy';

const repository = 'https://github.com/timothyokooboh/code-comprehension';

export default defineConfig({
  title: copy.title,
  description: copy.description,
  lang: 'en-US',
  appearance: true,
  cleanUrls: true,
  srcExclude: ['README.md'],
  base: process.env.DOCS_BASE || '/',
  head: [
    [
      'link',
      { rel: 'icon', type: 'image/svg+xml', href: `${process.env.DOCS_BASE || '/'}mark.svg` },
    ],
  ],
  themeConfig: {
    logo: '/mark.svg',
    nav: [
      { text: copy.guide, link: '/guide/quick-start' },
      { text: copy.skills, link: '/skills/product-explainer' },
    ],
    sidebar: [
      {
        text: copy.start,
        items: [
          { text: copy.quickStart, link: '/guide/quick-start' },
          { text: copy.how, link: '/guide/how-it-works' },
        ],
      },
      {
        text: copy.skills,
        items: ['product-explainer', 'product-quiz', 'change-explainer', 'change-quiz'].map(
          (skill) => ({ text: skill, link: `/skills/${skill}` }),
        ),
      },
      {
        text: copy.use,
        items: [
          { text: copy.quizzes, link: '/guide/quizzes' },
          { text: copy.config, link: '/guide/configuration' },
          { text: copy.updates, link: '/guide/updating' },
          { text: copy.help, link: '/guide/troubleshooting' },
        ],
      },
    ],
    search: { provider: 'local' },
    outline: { label: copy.outline, level: [2, 3] },
    socialLinks: [{ icon: 'github', link: repository }],
    editLink: { pattern: `${repository}/edit/main/apps/docs/:path`, text: copy.edit },
    footer: { message: copy.footer },
  },
});
