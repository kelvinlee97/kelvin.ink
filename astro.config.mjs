// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://kelvin.ink',
  trailingSlash: 'ignore',
  i18n: {
    locales: ['en', 'zh'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
});
