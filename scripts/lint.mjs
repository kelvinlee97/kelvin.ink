// 能机械判断的站点规则。检查挂了就修代码；规则本身要改，先问 Kelvin。
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { parse } from '@astrojs/compiler-rs';
import { copy } from '../src/i18n.ts';

const errors = [];
const fail = (msg) => errors.push(msg);
const read = (path) => readFileSync(path, 'utf8');
const files = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], { encoding: 'utf8' })
  .split('\0')
  .filter(Boolean);

// 仓库是公开的：不放私人电话或 WhatsApp 号码
const contact = [
  /\bwa\.(me|link)\//i,
  /(api|chat)\.whatsapp\.com/i,
  /whatsapp\.com\/send/i,
  /whatsapp:\/\//i,
  /\btel:\+?\d/i,
  // 马新号码，允许空格、点、括号、横线分隔
  /(?<![\d.])\+?6[05][\s().-]{0,3}(?:\d[\s().-]{0,2}){7,9}\d(?!\d|\.\d)/,
  /(?<![\d.])01\d[\s().-]{0,3}\d{3,4}[\s().-]{0,2}\d{4}(?!\d|\.\d)/,
];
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
if (!/defaultLocale:\s*'en'/.test(astro)) fail("astro.config.mjs 的 defaultLocale 必须是 'en'");
if (!read('src/config.ts').includes("SITE_URL = 'https://kelvin.ink'")) fail("src/config.ts 的 SITE_URL 必须是 'https://kelvin.ink'");
if (!read('src/pages/index.astro').includes('lang="en"')) fail('src/pages/index.astro 必须是英文首页');
if (!read('src/pages/zh/index.astro').includes('lang="zh"')) fail('src/pages/zh/index.astro 必须是中文首页');

// 文案：只在 src/i18n.ts
const strip = (code) => code.replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->|(^|\s)\/\/.*$/gm, '$1');
for (const file of files.filter((f) => /^src\/.*\.(astro|ts)$/.test(f) && f !== 'src/i18n.ts')) {
  if (/\p{Script=Han}/u.test(strip(read(file)))) fail(`${file} 里有中文文案，移到 src/i18n.ts`);
}
// 模板里直接写死的英文。用 Astro 解析器读语法树，不靠正则猜哪里是文字。
// 品牌名不算文案。旧 /en/ 跳转页没有文案可翻。
const brand = /kelvin|\.ink|GitHub|WhatsApp/gi;
const textAttrs = new Set(['alt', 'title', 'aria-label', 'placeholder']);
// 表达式里会显示到页面上的字符串。条件、函数参数、对象键不算。
const shown = (e) => {
  if (!e) return [];
  if (e.type === 'Literal') return typeof e.value === 'string' ? [e.value] : [];
  if (e.type === 'TemplateLiteral') return [...e.quasis.map((q) => q.value.cooked), ...e.expressions.flatMap(shown)];
  if (e.type === 'ConditionalExpression') return [...shown(e.consequent), ...shown(e.alternate)];
  if (e.type === 'LogicalExpression' || (e.type === 'BinaryExpression' && e.operator === '+')) return [...shown(e.left), ...shown(e.right)];
  if (e.type === 'ArrayExpression') return e.elements.flatMap(shown);
  if (e.type === 'ParenthesizedExpression') return shown(e.expression);
  return [];
};
const literals = (node, found = []) => {
  if (Array.isArray(node)) node.forEach((n) => literals(n, found));
  else if (node && typeof node === 'object') {
    if (node.type === 'JSXElement' && ['script', 'style'].includes(node.openingElement.name.name)) return found;
    if (node.type === 'JSXText') found.push(node.value.replace(/&#?\w+;/g, ' '));
    if (node.type === 'JSXElement' || node.type === 'JSXFragment') {
      for (const child of node.children) if (child.type === 'JSXExpressionContainer') found.push(...shown(child.expression));
    }
    if (node.type === 'JSXAttribute' && textAttrs.has(node.name.name)) {
      found.push(...shown(node.value?.type === 'JSXExpressionContainer' ? node.value.expression : node.value));
    }
    Object.values(node).forEach((n) => literals(n, found));
  }
  return found;
};
for (const file of files.filter((f) => /^src\/(components|layouts|pages)\/.*\.astro$/.test(f) && f !== 'src/pages/en/index.astro')) {
  const { ast, diagnostics } = await parse(read(file));
  if (diagnostics?.length) fail(`${file} 解析失败：${diagnostics[0].text ?? diagnostics[0].message}`);
  for (const text of literals(ast.body)) {
    if (/\p{L}{2,}/u.test(text.replace(brand, ''))) fail(`${file} 里写死了文案“${text.trim()}”，移到 src/i18n.ts`);
  }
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

// 设计 craft floor 里能机械判断的部分：不加渐变文字、彩色发光阴影、emoji 图标
for (const file of files.filter((f) => /^src\/.*\.(astro|css)$/.test(f))) {
  const code = strip(read(file));
  if (/background-clip\s*:\s*text|text-fill-color\s*:\s*transparent/.test(code)) fail(`${file} 用了渐变文字`);
  for (const [, value] of code.matchAll(/(?:(?:box|text)-shadow\s*:|drop-shadow\()([^;}"]*)/g)) {
    // 先拿掉各种写法的黑色，剩下还有颜色就算彩色
    const black = /#000(000)?[0-9a-f]{0,2}\b|(rgba?|hsla?|oklch|oklab|lch|lab)\(\s*0(deg|%)?[\s,]+0%?[\s,]+0%?(?![\d.])[^)]*\)|var\(--ease\)/gi;
    const rest = value.replace(black, '');
    if (/#[0-9a-f]{3}|var\(|rgb|hsl|oklch|color-mix|\b(red|green|blue|lime|cyan|magenta|yellow|orange|purple|pink|white|gold|violet|teal|aqua|indigo|crimson|coral|salmon)\b/i.test(rest)) {
      fail(`${file} 的阴影带颜色“${value.trim()}”，只用黑色阴影`);
    }
  }
}
const emoji = /(?![©®™])\p{Extended_Pictographic}/u;
for (const file of files.filter((f) => /^src\/.*\.astro$/.test(f))) {
  if (emoji.test(read(file))) fail(`${file} 里有 emoji，图标用 src/components/Icon.astro`);
}
// 首屏对话示意模拟聊天内容，里面的 emoji 不是图标
const noEmoji = (value, path) => {
  if (path.startsWith('.hero.demo.')) return;
  if (typeof value === 'string') { if (emoji.test(value)) fail(`i18n ${path}: 有 emoji`); }
  else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) noEmoji(v, `${path}.${k}`);
};
noEmoji(copy.zh, '');
noEmoji(copy.en, '');

// 广告来源只写进 mailto 主题。WhatsApp 时代留下的 text 参数不能再出现。
const base = read('src/layouts/Base.astro');
if (base.includes("protocol === 'mailto:' ? 'subject' : 'text'") || /:\s*'text'/.test(base)) {
  fail('Base.astro 还在把 utm 写进 text 参数，只应附在 mailto 主题末尾');
}
if (!base.includes("a.protocol === 'mailto:'") || !base.includes("searchParams.has('subject')")) {
  fail('Base.astro 必须只把 utm_source / utm_campaign 附在 mailto 主题末尾');
}

const sitemap = read('public/sitemap.xml');
if (!sitemap.includes('<loc>https://kelvin.ink/</loc>')) fail('sitemap 必须列出 https://kelvin.ink/');
if (!sitemap.includes('<loc>https://kelvin.ink/zh/</loc>')) fail('sitemap 必须列出 https://kelvin.ink/zh/');
if (sitemap.includes('/en/')) fail('sitemap 不能列出 /en/，那个地址只会跳到 /');

// 分享图：1200×630，og.html 里的主标题和网站一致
if (files.includes('public/og.png')) fail('不要再用 public/og.png，英文用 og-en.png，中文用 og-zh.png');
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
