export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: ['@nuxt/ui', '@nuxt/image', '@nuxt/eslint', '@nuxtjs/seo'],

  css: [
    '@fontsource/aspekta/500.css',
    '@fontsource/aspekta/600.css',
    '@fontsource/fira-mono/500.css',
    '~/assets/css/main.css'
  ],

  colorMode: {
    preference: 'light',
    fallback: 'light'
  },

  fonts: {
    families: [
      { name: 'Aspekta', provider: 'none' },
      { name: 'Fira Mono', provider: 'none' }
    ]
  },

  eslint: {
    config: {
      stylistic: false
    }
  },

  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL || 'https://nagahss.id',
    name: 'Pawadahan Utuh Aluh HSS (Nagahss)',
    description:
      'Website resmi Pawadahan Utuh Aluh Kabupaten Hulu Sungai Selatan di bawah Disporapar Kab. HSS. Baadat, Babakat, Babarkat — promosi wisata Loksado, wastra Sasirangan, kuliner Kandangan, dan budaya Banjar.',
    defaultLocale: 'id'
  },

  ogImage: {
    enabled: false
  },

  robots: {
    disallow: ['/admin', '/api/']
  },

  app: {
    head: {
      htmlAttrs: { lang: 'id', class: 'scroll-smooth' },
      link: [{ rel: 'icon', type: 'image/png', href: '/images/logo.png' }]
    }
  },

  image: {
    quality: 85,
    format: ['webp', 'avif']
  }
})
