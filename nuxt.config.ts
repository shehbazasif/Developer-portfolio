import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css: ['@fontsource/silkscreen/400.css', '@fontsource/silkscreen/700.css', '@fontsource-variable/geist', '@fontsource-variable/geist-mono', '~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Shehbaz Asif — Frontend Developer',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Shehbaz Asif is a frontend developer in Doha who builds fast, accessible Vue and Nuxt products, and designs them too.' },
        { name: 'theme-color', content: '#0A0A0A' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
      // Set the theme before first paint so there's no flash.
      script: [{ innerHTML: "try{var t=localStorage.getItem('theme')||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}" }],
    },
  },
  nitro: { prerender: { crawlLinks: true, routes: ['/'] } },
})
