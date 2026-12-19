# kelvin.ink

Kelvin 的 AI 产品工作室站点。Astro 静态站，push 到 `main` 后由 GitHub Actions 部署到 GitHub Pages。

## 改内容

- 产品、文案、邮箱、Google 表单链接都在 `src/config.ts`。
- `FORMS.waitlist` / `FORMS.contact` 为空时，按钮会退回到 mailto。

## 切到 kelvin.ink 根域名

`astro.config.mjs` 里把 `site` 改为 `https://kelvin.ink`，删掉 `base`；新增 `public/CNAME`，内容为 `kelvin.ink`；然后在 Namecheap 改 DNS。
