// 构建出的 dist/ 在真实浏览器里的行为。外部请求一律拦掉，结果不受网络影响。
import assert from 'node:assert/strict';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright';

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };
const PAGES = ['/', '/zh/'];
const config = readFileSync('src/config.ts', 'utf8');
let server, browser, origin;

before(async () => {
  assert.ok(existsSync('dist/index.html'), '先运行 npm run build');
  server = createServer((req, res) => {
    let file = join('dist', decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
    if (!existsSync(file)) return res.writeHead(404).end();
    res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file));
  });
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  origin = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch();
});
after(async () => {
  await browser?.close();
  server?.close();
});

async function open(path, width = 1440) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  const errors = [];
  const external = [];
  await page.route((url) => url.origin !== origin, (route) => {
    external.push(route.request().url());
    route.fulfill({ body: '' });
  });
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
  await page.goto(origin + path, { waitUntil: 'networkidle' });
  return { page, errors, external };
}

for (const path of PAGES) {
  for (const width of [320, 375, 1440]) {
    test(`${path} ${width}px：无横向溢出、无报错`, async () => {
      const { page, errors } = await open(path, width);
      const scroll = await page.evaluate(() => document.documentElement.scrollWidth);
      assert.ok(scroll <= width, `页面宽 ${scroll}px，超过视口 ${width}px`);
      // .hero 是 overflow:hidden，标题又可能 nowrap 溢出自己的盒子，所以量文字本身
      const broken = await page.evaluate(() => {
        const bad = [];
        const demo = document.querySelector('.demo').getBoundingClientRect();
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        for (let node; (node = walker.nextNode()); ) {
          const text = node.textContent.trim();
          if (!text || node.parentElement.closest('script, style')) continue;
          const range = document.createRange();
          range.selectNodeContents(node);
          for (const r of range.getClientRects()) {
            if (!r.width) continue;
            if (r.right > innerWidth + 1 || r.left < -1) bad.push(`超出视口: ${text.slice(0, 30)}`);
            const onDemo = r.right > demo.left + 1 && r.left < demo.right - 1 && r.bottom > demo.top + 1 && r.top < demo.bottom - 1;
            if (onDemo && node.parentElement.closest('.hero-copy')) bad.push(`压到对话示意: ${text.slice(0, 30)}`);
          }
        }
        return bad;
      });
      assert.deepEqual(broken, []);
      if (width === 1440) {
        const demo = await page.locator('.demo').boundingBox();
        assert.ok(demo.width >= 360, `首屏对话示意被标题挤到 ${demo.width}px`);
      }
      assert.deepEqual(errors, []);
      await page.close();
    });
  }

  test(`${path}：语言、canonical、hreflang 和分享图对得上`, async () => {
    const { page } = await open(path);
    const lang = path === '/' ? 'en' : 'zh-CN';
    const canonical = path === '/' ? 'https://kelvin.ink/' : 'https://kelvin.ink/zh/';
    const og = path === '/' ? 'https://kelvin.ink/og-en.png' : 'https://kelvin.ink/og-zh.png';
    assert.equal(await page.locator('html').getAttribute('lang'), lang);
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), canonical);
    assert.equal(await page.locator('link[hreflang="en"]').getAttribute('href'), 'https://kelvin.ink/');
    assert.equal(await page.locator('link[hreflang="zh"]').getAttribute('href'), 'https://kelvin.ink/zh/');
    assert.equal(await page.locator('link[hreflang="x-default"]').getAttribute('href'), 'https://kelvin.ink/');
    assert.equal(await page.locator('meta[property="og:image"]').getAttribute('content'), og);
    assert.equal(await page.locator('meta[name="twitter:image"]').getAttribute('content'), og);
    await page.close();
  });

  test(`${path}：站内链接和资源都存在`, async () => {
    const { page } = await open(path);
    const { urls, missing } = await page.evaluate(() => {
      const urls = [], missing = [];
      for (const el of document.querySelectorAll('a[href], link[href], script[src], img[src], meta[property="og:image"]')) {
        const raw = el.getAttribute('href') ?? el.getAttribute('src') ?? el.getAttribute('content');
        if (raw.startsWith('#')) { if (!document.getElementById(raw.slice(1))) missing.push(raw); continue; }
        const u = new URL(raw, location.href);
        if (u.origin === location.origin || u.origin === 'https://kelvin.ink') urls.push(u.pathname);
      }
      return { urls, missing };
    });
    assert.deepEqual(missing, [], '锚点指向不存在的 id');
    for (const url of new Set(urls)) assert.equal((await fetch(origin + url)).status, 200, url);
    await page.close();
  });

  test(`${path}：FAQ 能展开`, async () => {
    const { page } = await open(path);
    const first = page.locator('details.qa').first();
    await first.locator('summary').click();
    assert.equal(await first.evaluate((d) => d.open), true);
    await page.close();
  });

  test(`${path}：主按钮走表单或邮件，点击会上报`, async () => {
    const { page } = await open(path);
    const hrefs = await page.locator('[data-cta]').evaluateAll((els) => els.map((a) => a.href));
    assert.ok(hrefs.length >= 5);
    for (const href of hrefs) assert.match(href, /^(mailto:hi@kelvin\.ink\?|https:\/\/(docs\.google\.com\/forms|forms\.gle)\/)/);
    // 每个主按钮和咨询邮件链接都要带 data-cta，漏标就追踪不到
    const untracked = await page
      .locator('a.btn:not([href^="#"]), a.fab, a[href^="mailto:hi@kelvin.ink?"]')
      .evaluateAll((els) => els.filter((a) => !a.dataset.cta).map((a) => a.outerHTML.slice(0, 80)));
    assert.deepEqual(untracked, []);
    // 逐个点击：dataLayer、GA4、Meta Pixel 三处都要收到
    const { names, sent } = await page.evaluate(() => {
      const sent = [];
      window.gtag = (...args) => sent.push(['ga4', args[1], args[2].cta]);
      window.fbq = (...args) => sent.push(['pixel', args[1], args[2].cta]);
      document.addEventListener('click', (e) => e.preventDefault(), true);
      window.dataLayer = [];
      const els = [...document.querySelectorAll('[data-cta]')];
      els.forEach((a) => a.click());
      for (const e of window.dataLayer) if (e.event === 'cta_click') sent.push(['layer', e.event, e.cta]);
      return { names: els.map((a) => a.dataset.cta), sent };
    });
    const got = (kind, event) => sent.filter((e) => e[0] === kind && e[1] === event).map((e) => e[2]);
    assert.deepEqual(got('layer', 'cta_click'), names);
    assert.deepEqual(got('ga4', 'generate_lead'), names);
    assert.deepEqual(got('pixel', 'Contact'), names);
    assert.ok(names.includes('hero') && names.includes('sticky'));
    await page.close();
  });

  test(`${path}：追踪 ID 为空时不加载对应脚本`, async () => {
    const { page, external } = await open(path);
    const unset = (key) => new RegExp(`${key}: (''|"")`).test(config);
    const banned = [unset('ga4') && 'googletagmanager.com', unset('metaPixel') && 'connect.facebook.net'].filter(Boolean);
    assert.deepEqual(external.filter((url) => banned.some((host) => url.includes(host))), []);
    if (banned.length === 2) assert.deepEqual(external, []);
    await page.close();
  });
}

test('切换两次语言，广告来源仍在邮件主题里且只出现一次', async () => {
  const { page } = await open('/?utm_source=a&utm_campaign=b');
  // 填了表单链接后，部分按钮不再是 mailto
  const subject = async () => new URL(await page.locator('[data-cta][href^="mailto:"]').first().getAttribute('href')).searchParams.get('subject');
  for (const next of ['/zh/', '/']) {
    await page.locator('a.lang').click();
    await page.waitForURL(origin + next);
    const value = await subject();
    assert.equal(value.split('[a / b]').length, 2, value);
  }
  await page.close();
});

test('旧链接 /en/ 跳到 /，保留 utm 和锚点', async () => {
  const html = readFileSync('dist/en/index.html', 'utf8');
  assert.match(html, /noindex/);
  assert.match(html, /rel="canonical" href="https:\/\/kelvin\.ink\/"/);
  const { page } = await open('/en/?utm_source=a#faq');
  await page.waitForURL(`${origin}/?utm_source=a#faq`);
  await page.close();
});

test('sitemap 只列出 / 和 /zh/', async () => {
  const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
  assert.match(sitemap, /<loc>https:\/\/kelvin\.ink\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/kelvin\.ink\/zh\/<\/loc>/);
  assert.equal(sitemap.includes('/en/'), false);
});

for (const width of [320, 1440]) {
  test(`404 页 ${width}px：中英都有、能回首页、noindex、不溢出`, async () => {
    const { page, errors } = await open('/404.html', width);
    assert.equal(await page.locator('meta[name="robots"]').getAttribute('content'), 'noindex');
    assert.deepEqual(await page.locator('main a').evaluateAll((els) => els.map((a) => a.getAttribute('href'))), ['/', '/zh/']);
    assert.ok((await page.evaluate(() => document.documentElement.scrollWidth)) <= width);
    assert.deepEqual(errors, []);
    await page.close();
  });
}

test('中文首屏标题在 641px 以上保持两行，每句不折行', async () => {
  for (const width of [768, 1440]) {
    const { page } = await open('/zh/', width);
    const rows = await page.locator('.hero h1 > span').evaluateAll((spans) => spans.map((s) => s.getClientRects().length));
    assert.deepEqual(rows, [1, 1], `${width}px`);
    await page.close();
  }
});
