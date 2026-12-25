# kelvin.ink

Kelvin 的 AI 产品工作室站点。Astro 静态站。先 `npm run build`，再 `npm run check`。push 到 `main` 后由 GitHub Actions 部署到 GitHub Pages。

## 改内容

- 不替 Kelvin 编造经历、数据、客户案例或承诺；不确定的事实先问他。
- 设计按 impeccable 的 craft floor：不加 eyebrow/kicker、渐变文字、emoji 图标、彩色发光阴影。图标用 `src/components/Icon.astro`。
- 改了主标题后，用 `scripts/og.html`（`?lang=zh` 为中文版）重新截 1200×630 的 `public/og-en.png` / `og-zh.png`。

## 域名

站点在 https://kelvin.ink。DNS 在 Namecheap。GitHub Pages 设置里的 Custom domain 也要是 kelvin.ink。
