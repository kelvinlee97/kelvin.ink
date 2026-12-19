// @ts-check
import { defineConfig } from 'astro/config';

// 预览阶段：kelvinlee97.github.io/kelvin.ink
// 切到 kelvin.ink 根域名时：site 改为 'https://kelvin.ink'，删掉 base，并加 public/CNAME
export default defineConfig({
  site: 'https://kelvinlee97.github.io',
  base: '/kelvin.ink',
  trailingSlash: 'ignore',
  i18n: {
    locales: ['zh', 'en'],
    defaultLocale: 'zh',
    routing: { prefixDefaultLocale: false },
  },
});
