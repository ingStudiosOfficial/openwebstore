import { md3 } from 'vuetify/blueprints';

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/icon/module', '@nuxt/image', '@nuxtjs/i18n', '@nuxtjs/seo', 'vuetify-nuxt-module', '@nuxtjs/google-fonts'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  vuetify: {
    vuetifyOptions: {
      blueprint: md3
    },
    moduleOptions: {
      styles: {
        configFile: 'assets/styles/settings.scss'
      }
    }
  },
  site: {
    name: 'Open Web Store',
  },
  app: {
    head: {
      link: [
        {
          rel: 'icon',
          type: 'image/webp',
          href: '/logo.webp',
        },
      ],
    },
  },
  css: ['~/assets/styles/main.css']
});
