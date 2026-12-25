import { defineConfig } from 'vitepress'
export default defineConfig({
  title: 'Eka Risyana',
  description:
    'Frontend developer at Mekari building responsive interfaces with Vue.js.',
  appearance: 'dark',
  head: [['link', { rel: 'icon', href: '/favicon.svg' }]],
  themeConfig: {
    nav: [
      { text: 'Home', link: '/', file: 'index.md' },
      {
        text: 'Experience',
        link: '/work-experience',
        file: 'work-experience.md',
      },
      { text: 'Skills', link: '/skills', file: 'skills.md' },
      { text: 'Portfolio', link: '/portfolio', file: 'portfolio.md' },
    ],
  },
})
