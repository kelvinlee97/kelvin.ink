# kelvin.ink

Kelvin 的 AI 产品工作室站点。Astro 静态站，push 到 `main` 后由 GitHub Actions 部署到 GitHub Pages。

## 发博客（Kelvin 给要点，Claude 写好并发布）

1. 中文写 `src/content/blog/zh/<slug>.md`，英文写 `src/content/blog/en/<slug>.md`，两种语言用同一个 slug（小写英文加连字符）。
2. frontmatter：`title`、`description`、`date`（YYYY-MM-DD），未完成的加 `draft: true`。
3. 发布前先 `npm run build`，构建通过再 push。
4. 不替 Kelvin 编造经历、数据或客户案例；不确定的事实先问他。

## 改内容

- 产品、文案、邮箱、Google 表单链接都在 `src/config.ts`。
- `FORMS.waitlist` / `FORMS.contact` 为空时，按钮会退回到 mailto。

## 切到 kelvin.ink 根域名

`astro.config.mjs` 里把 `site` 改为 `https://kelvin.ink`，删掉 `base`；新增 `public/CNAME`，内容为 `kelvin.ink`；然后在 Namecheap 改 DNS。
