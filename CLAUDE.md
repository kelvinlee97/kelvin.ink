# kelvin.ink

Kelvin 的 AI 产品工作室站点。Astro 静态站，push 到 `main` 后由 GitHub Actions 部署到 GitHub Pages。

## 改内容

- 首页文案（中英）全在 `src/i18n.ts`；结构在 `src/components/Home.astro`。
- 邮箱、Google 表单、GA4 / Meta Pixel ID 在 `src/config.ts`。咨询表单为空时，主按钮退回到 mailto；追踪 ID 为空时不加载脚本。
- 不在网站或仓库里放 Kelvin 的私人电话或 WhatsApp 号码（仓库是公开的）。客户先留资，Kelvin 再主动联系。
- 不替 Kelvin 编造经历、数据、客户案例或承诺；不确定的事实先问他。
- 设计按 impeccable 的 craft floor：不加 eyebrow/kicker、渐变文字、emoji 图标、彩色发光阴影。图标用 `src/components/Icon.astro`。
- 分享图 `public/og-en.png` / `og-zh.png` 由 `scripts/og.html`（`?lang=zh` 为中文版）按 1200×630 截图生成，改了主标题要重新生成。

## 投放广告

- 广告链接带 `utm_source` / `utm_campaign`，页面会记住并附在邮件主题末尾，方便知道客户从哪个广告来。
- 每个主按钮带 `data-cta`，点击时推送 `cta_click` 到 dataLayer，并触发 GA4 `generate_lead` 和 Meta Pixel `Contact`。

## 域名

站点在 https://kelvin.ink （GitHub Pages 自定义域名，DNS 在 Namecheap）。`public/CNAME` 记录域名，Pages 设置里的 Custom domain 也要是 kelvin.ink。

## Principles

Read the matching file before changing that area, and update it in the same PR when a principle changes. Items under "To confirm" are not settled: ask Kelvin.

- `docs/PRODUCT.md`: copy, calls to action, sections.
- `docs/DESIGN.md`: styles, layout, motion.
- `docs/SECURITY.md`: contact details, tracking, third-party scripts, deployment.
