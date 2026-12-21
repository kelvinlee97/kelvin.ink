// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://kelvin.ink',
  trailingSlash: 'ignore',
  i18n: {
    locales: ['zh', 'en'],
    defaultLocale: 'zh',
    routing: { prefixDefaultLocale: false },
  },
});
