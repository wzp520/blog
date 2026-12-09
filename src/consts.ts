// 全站配置:改这里就能改站名、作者、评论设置

export const SITE_TITLE = '我的技术博客';
export const SITE_DESCRIPTION = '后端、架构与 AI 工程的学习笔记。';
export const SITE_AUTHOR = 'xuanhua';

// Giscus 评论(评论存在 GitHub Discussions 里)
// 到 https://giscus.app 填入仓库名后,把页面生成的 4 个值抄到这里。
// repo 留空时文章页不显示评论区。
export const GISCUS = {
	repo: 'wzp520/blog',
	repoId: 'MDEwOlJlcG9zaXRvcnkyNDY4Nzg0NTE=',
	category: 'Announcements',
	categoryId: 'DIC_kwDODrcQ884DNDxl',
};
