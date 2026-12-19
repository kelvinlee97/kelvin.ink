# kelvin.ink

Kelvin 的 AI 产品工作室站点。Astro 静态站，push 到 `main` 后由 GitHub Actions 部署到 GitHub Pages。

## 改内容

- 首页文案（中英）全在 `src/i18n.ts`；结构在 `src/components/Home.astro`。
- WhatsApp 号码、邮箱、Google 表单、GA4 / Meta Pixel ID 在 `src/config.ts`。号码或表单为空时，按钮退回到 mailto；追踪 ID 为空时不加载脚本。
- 不替 Kelvin 编造经历、数据、客户案例或承诺；不确定的事实先问他。
- 设计按 impeccable 的 craft floor：不加 eyebrow/kicker、渐变文字、emoji 图标、彩色发光阴影。图标用 `src/components/Icon.astro`。
- 分享图 `public/og.png` 由 `scripts/og.html` 截图生成，改了主标题要重新生成。

## 投放广告

- 广告链接带 `utm_source` / `utm_campaign`，页面会记住并附在 WhatsApp 消息或邮件主题末尾，方便知道客户从哪个广告来。
- 每个主按钮带 `data-cta`，点击时推送 `cta_click` 到 dataLayer，并触发 GA4 `generate_lead` 和 Meta Pixel `Contact`。

## 切到 kelvin.ink 根域名

`astro.config.mjs` 里把 `site` 改为 `https://kelvin.ink`，删掉 `base`；新增 `public/CNAME`，内容为 `kelvin.ink`；然后在 Namecheap 改 DNS。
