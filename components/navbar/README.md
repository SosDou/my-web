# 顶部导航栏

参见[模块索引](../../docs/README.md#模块索引)和[应用与路由](../../app/README.md)。

多语言根布局调用 [`Navbar({ params })`](navbar.tsx) 生成粘性顶部导航。Logo 使用 [siteConfig](../../config/site.ts) 中的站点名称并链接首页。主导航通过 `navbar` 字典提供首页、文章、工具三个入口，每项沿用当前 URL 的语言前缀。

导航右侧组合[语言切换器](../language-switcher/README.md)与[主题切换器](../theme-switcher/README.md)。链接使用 [Button](../ui/README.md#按钮) 的 `ghost` 变体并通过 Next.js Link 保留链接语义。导航高度、页面宽度及层级取自[全局设计令牌](../../docs/design-system.md)。

修改主导航时更新 `links` 和各语言的 `navbar` 字典，并验证小屏上的主链接和两个菜单。
