---
name: verify
description: "构建 kelvin.ink，在真实浏览器里打开并想办法弄坏它，确认改动可用。任何改变页面、文案、样式、链接或配置的改动，在开 PR 或说完成之前都要用；只改 README、CLAUDE.md 不用。"
user-invocable: true
---

在仓库根目录运行。

1. 构建：`npm ci && npm run build`。
2. 启动：`npm run preview`，用浏览器（Playwright 或 Chrome）打开 `/` 和 `/zh/`，各看 1440px 和 375px 宽，截图并亲眼看图。
3. 试着弄坏你的改动，至少包括：
   - 320px 宽：没有横向滚动，标题和对话演示没有被挤压。
   - 两种语言：`/` 全英文，`/zh/` 全中文（品牌名和语言切换除外），切换按钮来回都对。
   - `/?utm_source=a&utm_campaign=b`：主按钮的邮件主题末尾带 `[a / b]`；`/en/?utm_source=a#faq` 跳到 `/` 后参数和锚点都还在。
   - 每个链接和 `#锚点` 都能打开，console 没有报错。云端被挡住的外部链接（例如 403）标“未验证”，不算坏。
   - 构建结果里没有私人电话或 WhatsApp 号码（示例里的价格和时间不算）。
4. 报告：写明跑了什么、看到什么，附真实输出和截图。构建或启动失败就贴错误。没检查的写“未验证”，不要用“构建通过”代替打开页面。最后关掉自己启动的 preview（云端会转后台：`npx astro preview stop`）。
