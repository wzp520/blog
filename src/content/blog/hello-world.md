---
title: '博客开张：用 Astro + Cloudflare Pages 零成本建站'
description: '这个博客是怎么搭起来的：静态生成、免费托管、Giscus 评论。'
pubDate: '2026-12-09'
---

## 为什么自己搭博客

- 笔记散落在各处，需要一个**公开、可检索、长期保留**的地方
- 写给别人看，会逼自己把问题讲清楚

## 技术选型

| 部分 | 方案 | 成本 |
|---|---|---|
| 站点生成 | Astro（Markdown 写文章，构建成静态 HTML） | 免费 |
| 托管 | Cloudflare Pages（全球 CDN） | 免费 |
| 评论 | Giscus（评论存在 GitHub Discussions） | 免费 |

## 写文章的流程

1. 在 `src/content/blog/` 新建一个 `.md` 文件
2. 本地预览：`npm run dev`
3. 发布：`npm run deploy`

```java
public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello, blog!");
    }
}
```
