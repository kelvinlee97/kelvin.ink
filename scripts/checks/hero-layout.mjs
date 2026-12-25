import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fail } from '../lib/fail.mjs';
import { exists, readText } from '../lib/walk.mjs';

const ROOT = new URL('../..', import.meta.url).pathname;

function assertHeroCss(css, label) {
  if (!/\.hero-grid\s*\{[^}]*minmax\(\s*0\s*,/.test(css)) {
    fail(`${label}: keep .hero-grid columns as minmax(0, …) so a long English title cannot crush the chat demo.`);
  }
  const nowrapRules = [...css.matchAll(/([^{}]*\.hero h1 \.line[^{]*)\{[^}]*white-space:\s*nowrap/g)];
  if (!nowrapRules.length) {
    fail(`${label}: keep :lang(zh) .hero h1 .line { white-space: nowrap } so the Chinese title stays on two lines.`);
  }
  for (const [, selector] of nowrapRules) {
    if (!selector.includes(':lang(zh)')) {
      fail(`${label}: white-space:nowrap on .hero h1 .line must be scoped to :lang(zh). English titles are longer and will squeeze the demo.`);
    }
  }
}

export async function check() {
  const src = await readText(join(ROOT, 'src/styles/global.css'));
  assertHeroCss(src, 'src/styles/global.css');

  const distCssDir = join(ROOT, 'dist/_astro');
  if (!(await exists(distCssDir))) fail('Run npm run build before npm run check so dist CSS can be inspected.');
  const cssFiles = (await readdir(distCssDir)).filter((f) => f.endsWith('.css'));
  if (!cssFiles.length) fail('Build emitted no CSS in dist/_astro/.');
  const built = (await Promise.all(cssFiles.map((f) => readText(join(distCssDir, f))))).join('\n');
  assertHeroCss(built, 'built CSS');
}
