import { defineConfig } from 'vitepress';
import { copy } from './copy';

import { repository, socialPreview } from './constants';

export default defineConfig({
  title: copy.title,
  description: copy.description,
  lang: 'en-US',
  appearance: true,
  cleanUrls: true,
  srcExclude: ['README.md'],
  base: process.env.DOCS_BASE || '/',
  head: [
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: copy.title }],
    ['meta', { property: 'og:title', content: copy.title }],
    ['meta', { property: 'og:description', content: copy.description }],
    ['meta', { property: 'og:image', content: socialPreview.imageUrl }],
    ['meta', { property: 'og:image:type', content: 'image/png' }],
    ['meta', { property: 'og:image:width', content: String(socialPreview.imageWidth) }],
    ['meta', { property: 'og:image:height', content: String(socialPreview.imageHeight) }],
    ['meta', { property: 'og:image:alt', content: copy.socialImageAlt }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: copy.title }],
    ['meta', { name: 'twitter:description', content: copy.description }],
    ['meta', { name: 'twitter:image', content: socialPreview.imageUrl }],
    ['meta', { name: 'twitter:image:alt', content: copy.socialImageAlt }],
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
