export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: false },
  modules: ['@nuxtjs/tailwindcss'],
  app: {
    head: {
      title: 'Chez Khmer — Street Food Cambodgienne à Lyon',
      htmlAttrs: { lang: 'fr' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Chez Khmer — Restaurant de street food cambodgienne authentique à Lyon. Bobun, Lok Lak, Amok, Banh Mi et plus encore. Fait maison, produits frais, prix accessibles.' },
        { property: 'og:title', content: 'Chez Khmer — Street Food Cambodgienne à Lyon' },
        { property: 'og:description', content: 'Saveurs authentiques du Cambodge au coeur de Lyon. Street food généreuse, fraîche et faite maison.' },
        { property: 'og:image', content: '/images/hero-bowl.jpg' },
        { property: 'og:type', content: 'website' },
        { name: 'theme-color', content: '#1a1a1a' },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Inter:wght@300;400;500;600;700&display=swap' },
      ],
    },
  },
  css: ['~/assets/css/main.css'],
})
