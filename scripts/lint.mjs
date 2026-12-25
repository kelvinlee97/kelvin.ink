// CLAUDE.md 里能机械判断的规则。改规则时两边一起改。
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { copy } from '../src/i18n.ts';

const errors = [];
const fail = (msg) => errors.push(msg);
const read = (path) => readFileSync(path, 'utf8');
const files = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], { encoding: 'utf8' })
  .split('\0')
  .filter(Boolean);

// 仓库是公开的：不放私人电话或 WhatsApp 号码
const contact = [/\bwa\.me\//i, /api\.whatsapp\.com/i, /whatsapp\.com\/send/i, /\btel:\+?\d/i, /\+6[05][\s-]?\d[\d\s-]{6,}/, /\b01\d[\s-]?\d{3,4}[\s-]?\d{4}\b/];
for (const file of files) {
  if (file === 'package-lock.json' || file === 'scripts/lint.mjs' || /\.(png|jpe?g|webp|ico|woff2?)$/.test(file)) continue;
  read(file).split('\n').forEach((line, i) => {
    if (contact.some((re) => re.test(line))) fail(`${file}:${i + 1} 疑似电话或 WhatsApp 号码/链接`);
  });
}

// 自定义域名
if (read('public/CNAME').trim() !== 'kelvin.ink') fail('public/CNAME 必须是 kelvin.ink');
const astro = read('astro.config.mjs');
if (!astro.includes("site: 'https://kelvin.ink'")) fail("astro.config.mjs 的 site 必须是 'https://kelvin.ink'");
if (/\bbase\s*:/.test(astro)) fail('astro.config.mjs 不能设 base，否则根域名上资源 404');

// 文案：只在 src/i18n.ts，中英结构一致，没有空字符串
for (const file of files.filter((f) => f.endsWith('.astro'))) {
  const code = read(file).replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->|(^|\s)\/\/.*$/gm, '$1');
  if (/\p{Script=Han}/u.test(code)) fail(`${file} 里有中文文案，移到 src/i18n.ts`);
}
const compare = (zh, en, path) => {
  if (typeof zh !== typeof en) return fail(`i18n ${path}: 中英类型不同或缺一边`);
  if (typeof zh === 'string') {
    if (!zh.trim() || !en.trim()) fail(`i18n ${path}: 有空文案`);
  } else if (zh && typeof zh === 'object') {
    for (const key of new Set([...Object.keys(zh), ...Object.keys(en)])) compare(zh[key], en[key], `${path}.${key}`);
  }
};
compare(copy.zh, copy.en, 'copy');

// 分享图：1200×630，og.html 里的主标题和网站一致
const og = read('scripts/og.html');
for (const lang of ['en', 'zh']) {
  const png = readFileSync(`public/og-${lang}.png`);
  const size = `${png.readUInt32BE(16)}×${png.readUInt32BE(20)}`;
  if (size !== '1200×630') fail(`public/og-${lang}.png 是 ${size}，应为 1200×630`);
  for (const line of copy[lang].hero.title) {
    if (!og.includes(line)) fail(`scripts/og.html 缺主标题“${line}”，改完重新生成分享图`);
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('lint: 通过');
