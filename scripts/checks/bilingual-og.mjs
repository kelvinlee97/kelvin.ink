import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fail } from '../lib/fail.mjs';
import { exists, readText } from '../lib/walk.mjs';

const ROOT = new URL('../..', import.meta.url).pathname;
const SITE = 'https://kelvin.ink';

function pngSize(buf) {
  if (buf.length < 24 || buf.toString('ascii', 1, 4) !== 'PNG') fail('Share images must be PNG files.');
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function keys(value, prefix = '') {
  if (typeof value === 'function') return [prefix];
  if (Array.isArray(value)) return value.flatMap((item, i) => keys(item, `${prefix}[${i}]`));
  if (value && typeof value === 'object') {
    return Object.keys(value).flatMap((key) => keys(value[key], `${prefix}.${key}`));
  }
  return [prefix];
}

export async function check() {
  const home = await readText(join(ROOT, 'src/components/Home.astro'));
  if (/[\u4e00-\u9fff]/.test(home) || /\bzh\s*\?/.test(home)) {
    fail('Move remaining homepage copy out of src/components/Home.astro and into src/i18n.ts. Home.astro should only read copy[lang].');
  }

  const { copy } = await import(join(ROOT, 'src/i18n.ts'));
  const zhKeys = new Set(keys(copy.zh));
  const enKeys = new Set(keys(copy.en));
  const missingEn = [...zhKeys].filter((k) => !enKeys.has(k));
  const missingZh = [...enKeys].filter((k) => !zhKeys.has(k));
  if (missingEn.length || missingZh.length) {
    fail(`Keep src/i18n.ts zh and en keys identical. Missing in en: ${missingEn.join(', ') || 'none'}. Missing in zh: ${missingZh.join(', ') || 'none'}.`);
  }

  const ogHtml = await readText(join(ROOT, 'scripts/og.html'));
  for (const line of [...copy.en.hero.title, ...copy.zh.hero.title]) {
    if (!ogHtml.includes(line)) {
      fail(`scripts/og.html is missing hero title “${line}”. Update the share-image source, then regenerate public/og-en.png and public/og-zh.png at 1200×630.`);
    }
  }

  if (await exists(join(ROOT, 'public/og.png'))) {
    fail('Delete public/og.png. Use public/og-en.png on / and public/og-zh.png on /zh/.');
  }

  for (const lang of ['en', 'zh']) {
    const file = join(ROOT, `public/og-${lang}.png`);
    if (!(await exists(file))) fail(`Add public/og-${lang}.png. Each language needs its own 1200×630 share image.`);
    const { width, height } = pngSize(await readFile(file));
    if (width !== 1200 || height !== 630) {
      fail(`public/og-${lang}.png is ${width}×${height}. Regenerate it at 1200×630 from scripts/og.html.`);
    }
  }

  const dist = join(ROOT, 'dist');
  if (!(await exists(dist))) fail('Run npm run build before npm run check so dist/ can be inspected.');

  const en = await readText(join(dist, 'index.html'));
  const zh = await readText(join(dist, 'zh/index.html'));

  if (!en.includes(`content="${SITE}/og-en.png"`)) {
    fail(`English pages must use ${SITE}/og-en.png as og:image.`);
  }
  if (!zh.includes(`content="${SITE}/og-zh.png"`)) {
    fail(`Chinese pages must use ${SITE}/og-zh.png as og:image.`);
  }
  if (en.includes('og.png"') || zh.includes('og.png"')) {
    fail('Built pages still reference og.png. Point Base.astro at /og-${lang}.png.');
  }

  if (!zh.includes('aria-label="主导航"')) fail('Chinese nav aria-label must be 主导航, not English.');
  if (!en.includes('aria-label="Main"')) fail('English nav aria-label must be Main.');
  if (zh.includes('whatsapp · ai-assistant')) fail('Chinese demo chrome must use the Chinese demoTitle from src/i18n.ts.');
  if (!zh.includes('WhatsApp · AI 助理')) fail('Chinese demo chrome is missing WhatsApp · AI 助理.');
  if (zh.includes('中文 / English')) fail('Chinese trust line still mixes English. Use 中文 / 英文沟通.');
  if (en.includes('English / 中文')) fail('English trust line still mixes Chinese. Use English / Chinese.');
  if (!zh.includes('问题') || !zh.includes('方案')) fail('Chinese ClaimFlow labels must be 问题 and 方案.');
  if (!en.includes('Problem') || !en.includes('Solution')) fail('English ClaimFlow labels must be Problem and Solution.');
}
