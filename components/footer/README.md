# 页脚

参见[模块索引](../../docs/README.md#模块索引)和[应用与路由](../../app/README.md)。

多语言根布局调用 [`Footer({ params })`](footer.tsx)。页脚包含返回当前语言首页的站点名称、文章／工具／其他三组站内链接，以及邮件和 GitHub 联系入口。`footer` 字典提供分组、链接和可访问名称，站点名称来自 [siteConfig](../../config/site.ts)。

要调整页脚入口，在组件的 `sections` 中维护路由并同步各语言的 `footer` 字典。页脚的链接独立于[文章列表](../articles/README.md)、[工具列表](../tools/README.md)和顶部主导航。
