# kelvin.ink

Kelvin 的 AI 产品工作室站点。Astro 静态站，push 到 `main` 后由 GitHub Actions 部署到 GitHub Pages。

## 检查

- 提交前跑 `npm run check`：`lint`（`astro check` + `scripts/lint.mjs`）和 `test`（构建后用浏览器跑 `tests/`）。提到 `main` 的 PR 由 `.github/workflows/check.yml` 跑同样的检查。
- 检查挂了就修代码。规则本身要改，先问 Kelvin，不为了变绿去改 `scripts/lint.mjs`、`tests/` 或 workflow。
- 机器判不了、仍要人看：有没有编造经历或承诺、设计审美、文案好坏、分享图画面是否过时。

## 改内容

- 首页结构在 `src/components/Home.astro`。文案在 `src/i18n.ts`，邮箱和追踪 ID 在 `src/config.ts`。
- 404 页面是 `src/pages/404.astro`。GitHub Pages 对所有找不到的网址都返回这一页，所以中英文放在同一页。
- 不在网站或仓库里放 Kelvin 的私人电话或 WhatsApp 号码（仓库是公开的）。检查只认常见写法，提交前自己再看一遍。
- 不替 Kelvin 编造经历、数据、客户案例或承诺；不确定的事实先问他。
- 设计按 impeccable 的 craft floor：不加 eyebrow/kicker、渐变文字、emoji 图标、彩色发光阴影。图标用 `src/components/Icon.astro`。
- 改了主标题后，用 `scripts/og.html`（`?lang=zh` 为中文版）重新截 `public/og-en.png` / `og-zh.png`。检查只核对尺寸和源文件里的标题，画面是否过时要人看。

## 域名

站点在 https://kelvin.ink 。DNS 在 Namecheap。GitHub Pages 设置里的 Custom domain 也要是 kelvin.ink。

## Principles

Read the matching file before changing that area, and update it in the same PR when a principle changes. Items under "To confirm" are not settled: ask Kelvin.

- `docs/PRODUCT.md`: copy, calls to action, sections.
- `docs/DESIGN.md`: styles, layout, motion.
- `docs/SECURITY.md`: contact details, tracking, third-party scripts, deployment.
