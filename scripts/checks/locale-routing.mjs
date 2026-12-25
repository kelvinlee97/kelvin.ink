import { join } from 'node:path';
import { fail } from '../lib/fail.mjs';
import { exists, readText } from '../lib/walk.mjs';

const ROOT = new URL('../..', import.meta.url).pathname;
const SITE = 'https://kelvin.ink';

function mustInclude(html, needle, fix) {
  if (!html.includes(needle)) fail(fix);
}

export async function check() {
  const astro = await readText(join(ROOT, 'astro.config.mjs'));
  if (!/defaultLocale:\s*'en'/.test(astro) && !/defaultLocale:\s*"en"/.test(astro)) {
    fail("Set astro.config.mjs defaultLocale to 'en'. English is served at / and Chinese at /zh/.");
  }

  const index = await readText(join(ROOT, 'src/pages/index.astro'));
  if (!index.includes('lang="en"')) {
    fail('src/pages/index.astro must render <Home lang="en" />. English is the default at /.');
  }
  const zhPage = await readText(join(ROOT, 'src/pages/zh/index.astro'));
  if (!zhPage.includes('lang="zh"')) {
    fail('src/pages/zh/index.astro must render <Home lang="zh" />.');
  }

  const redirect = await readText(join(ROOT, 'src/pages/en/index.astro'));
  if (!redirect.includes('location.search') || !redirect.includes('location.hash')) {
    fail('Keep the /en/ redirect passing location.search and location.hash so old ad links keep utm parameters and anchors.');
  }

  if (await exists(join(ROOT, 'public/sitemap.xml'))) {
    fail('Delete public/sitemap.xml. The sitemap is generated from localePath() in src/pages/sitemap.xml.ts.');
  }
  if (!(await exists(join(ROOT, 'src/pages/sitemap.xml.ts')))) {
    fail('Add src/pages/sitemap.xml.ts so the sitemap cannot drift from the / and /zh/ routes.');
  }

  const dist = join(ROOT, 'dist');
  if (!(await exists(dist))) fail('Run npm run build before npm run check so dist/ can be inspected.');

  const en = await readText(join(dist, 'index.html'));
  mustInclude(en, '<html lang="en">', 'Built / must be English (<html lang="en">).');
  mustInclude(en, `<link rel="canonical" href="${SITE}/">`, `Built / canonical must be ${SITE}/.`);
  mustInclude(en, `hreflang="zh" href="${SITE}/zh/"`, `Built / must point hreflang zh at ${SITE}/zh/.`);
  mustInclude(en, `hreflang="en" href="${SITE}/"`, `Built / must point hreflang en at ${SITE}/.`);
  mustInclude(en, `hreflang="x-default" href="${SITE}/"`, `Built / x-default must be ${SITE}/.`);

  const zh = await readText(join(dist, 'zh/index.html'));
  mustInclude(zh, '<html lang="zh-CN">', 'Built /zh/ must be Chinese (<html lang="zh-CN">).');
  mustInclude(zh, `<link rel="canonical" href="${SITE}/zh/">`, `Built /zh/ canonical must be ${SITE}/zh/.`);

  const oldEn = await readText(join(dist, 'en/index.html'));
  mustInclude(oldEn, 'location.search', 'Built /en/ must keep query parameters when redirecting to /.');
  mustInclude(oldEn, 'location.hash', 'Built /en/ must keep the URL hash when redirecting to /.');
  mustInclude(oldEn, 'noindex', 'Built /en/ must stay noindex.');
  mustInclude(oldEn, `<link rel="canonical" href="${SITE}/">`, `Built /en/ canonical must be ${SITE}/.`);

  const sitemapPath = join(dist, 'sitemap.xml');
  if (!(await exists(sitemapPath))) fail('Build did not emit dist/sitemap.xml.');
  const sitemap = await readText(sitemapPath);
  mustInclude(sitemap, `<loc>${SITE}/</loc>`, `Sitemap must list ${SITE}/.`);
  mustInclude(sitemap, `<loc>${SITE}/zh/</loc>`, `Sitemap must list ${SITE}/zh/.`);
  if (sitemap.includes('/en/')) fail('Sitemap must not list /en/. That URL only redirects to /.');
}
