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
      // .hero 是 overflow:hidden，被裁掉的内容不会撑宽页面，要逐个元素量
      const clipped = await page.evaluate(() =>
        [...document.querySelectorAll('h1, h2, h3, p, li, dt, dd, summary, .btn, .demo')]
          .filter((el) => el.offsetWidth && el.getBoundingClientRect().right > innerWidth + 1)
          .map((el) => `${el.tagName} ${el.textContent.trim().slice(0, 30)}`),
      );
      assert.deepEqual(clipped, [], '有内容超出视口右边');
      if (width === 1440) {
        const demo = await page.locator('.demo').boundingBox();
        assert.ok(demo.width >= 360, `首屏对话示意被标题挤到 ${demo.width}px`);
      }
      assert.deepEqual(errors, []);
      await page.close();
    });
  }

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
    await page.evaluate(() => document.addEventListener('click', (e) => e.preventDefault(), true));
    await page.locator('[data-cta="hero"]').click();
    const events = await page.evaluate(() => window.dataLayer.filter((e) => e.event === 'cta_click'));
    assert.deepEqual(events.map((e) => e.cta), ['hero']);
    await page.close();
  });

  test(`${path}：追踪 ID 为空时不请求第三方`, { skip: !(/ga4: ''/.test(config) && /metaPixel: ''/.test(config)) }, async () => {
    const { page, external } = await open(path);
    assert.deepEqual(external, []);
    await page.close();
  });
}

test('切换两次语言，广告来源仍在邮件主题里且只出现一次', async () => {
  const { page } = await open('/?utm_source=a&utm_campaign=b');
  const subject = async () => new URL(await page.locator('[data-cta="hero"]').getAttribute('href')).searchParams.get('subject');
  for (const next of ['/zh/', '/']) {
    await page.locator('a.lang').click();
    await page.waitForURL(origin + next);
    const value = await subject();
    assert.equal(value.split('[a / b]').length, 2, value);
  }
  await page.close();
});

test('旧链接 /en/ 跳到 /，保留 utm 和锚点', async () => {
  const { page } = await open('/en/?utm_source=a#faq');
  await page.waitForURL(`${origin}/?utm_source=a#faq`);
  await page.close();
});
