export default defineNuxtConfig({
  modules: ['../../../src/module'],
  compatibilityDate: '2025-06-06',
  llms: {
    domain: 'https://llms.nuxt.com',
    title: 'Nuxt LLMs module',
    // Keep the routes dynamic so the hooks run on every request.
    prerender: false,
    full: {
      title: 'Nuxt LLMs module full documentation',
      description: 'The complete documentation',
    },
  },
})
