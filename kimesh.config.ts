import { defineKmConfig } from '@kimesh/kit';

export default defineKmConfig({
  name: 'kimesh-app',
  app: {
    head: {
      title: 'Kimesh App',
      titleTemplate: '%s | Kimesh',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      ],
      htmlAttrs: {
        lang: 'en',
      },
    },
  },
});
