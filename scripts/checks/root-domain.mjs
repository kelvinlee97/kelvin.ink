import { join } from 'node:path';
import { fail } from '../lib/fail.mjs';
import { exists, readText } from '../lib/walk.mjs';

const ROOT = new URL('../..', import.meta.url).pathname;
const SITE = 'https://kelvin.ink';

export async function check() {
  const config = await readText(join(ROOT, 'astro.config.mjs'));
  if (!config.includes(`site: '${SITE}'`) && !config.includes(`site: "${SITE}"`)) {
    fail(`Set astro.config.mjs site to '${SITE}'. A GitHub Pages project base makes CSS and images 404 on the custom domain.`);
  }
  if (/\bbase\s*:/.test(config)) {
    fail(`Remove base from astro.config.mjs. kelvin.ink is served from the domain root, so asset URLs must start with /.`);
  }

  const cnamePath = join(ROOT, 'public/CNAME');
  if (!(await exists(cnamePath))) {
    fail('Add public/CNAME containing kelvin.ink so GitHub Pages keeps the custom domain.');
  }
  const cname = (await readText(cnamePath)).trim();
  if (cname !== 'kelvin.ink') {
    fail(`public/CNAME must be kelvin.ink, found ${JSON.stringify(cname)}.`);
  }

  const appConfig = await readText(join(ROOT, 'src/config.ts'));
  if (!appConfig.includes(`SITE_URL = '${SITE}'`) && !appConfig.includes(`SITE_URL = "${SITE}"`)) {
    fail(`Set SITE_URL in src/config.ts to '${SITE}' so canonical and Open Graph URLs match the custom domain.`);
  }

  const dist = join(ROOT, 'dist');
  if (!(await exists(dist))) fail('Run npm run build before npm run check so dist/ can be inspected.');

  const distCname = join(dist, 'CNAME');
  if (!(await exists(distCname)) || (await readText(distCname)).trim() !== 'kelvin.ink') {
    fail('dist/CNAME is missing or not kelvin.ink. Keep public/CNAME so the Pages deploy publishes the custom domain.');
  }

  for (const page of ['index.html', 'zh/index.html']) {
    const html = await readText(join(dist, page));
    if (/(?:href|src|content)="\/kelvin\.ink\//.test(html)) {
      fail(`${page} still prefixes assets with /kelvin.ink/. Remove astro base and rebuild for the root domain.`);
    }
    if (!html.includes('href="/_astro/') && !html.includes('href="/favicon.svg"')) {
      fail(`${page} is missing root-absolute asset URLs. Rebuild with site ${SITE} and no base.`);
    }
    if (!html.includes(`href="${SITE}/`) && !html.includes(`content="${SITE}/`) && !html.includes(`href="${SITE}"`)) {
      fail(`${page} canonical/OG URLs must use ${SITE}.`);
    }
  }
}
