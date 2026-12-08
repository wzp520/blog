# 我的技术博客

Astro 静态博客，部署在 Cloudflare Pages，评论用 Giscus。

| 操作 | 命令 |
|---|---|
| 写文章 | 在 `src/content/blog/` 新建 `.md`（frontmatter 要有 title / description / pubDate） |
| 本地预览 | `npm run dev`，打开 http://localhost:4321 |
| 发布 | `npm run deploy` |

- 站名、作者、评论配置：`src/consts.ts`
- 自我介绍：`src/pages/about.astro`
