# 设计语言展示页

参见[模块索引](../../docs/README.md#模块索引)和[全局设计系统](../../docs/design-system.md)。

[`DesignLanguage({ params })`](design-language.tsx) 是 [`/[lang]/design-language`](../../app/%5Blang%5D/design-language/page.tsx) 的服务端正文组件，由页脚「其他」分组链接。它加载 `designLanguage` 字典，组合面包屑、目录和正文，展示设计原则、色彩、排版、间距、圆角、操作样式、卡片和动效样例。

正文与样例结构由 [design-language.tsx](design-language.tsx) 管理，[design-language.module.css](design-language.module.css) 维护展示页布局和样例样式，并引用全局 CSS 令牌。页面中的操作样例以静态元素展示状态，功能组件的接口见[通用 UI](../ui/README.md)。

更新展示页时，在各语言字典同步文案。修改章节时同步标题 `id` 与目录项。变更演示数值时核对[全局令牌](../../app/design-tokens.css)以及源码中手动展示的度量和色值。在窄屏、两种主题和减少动态效果模式下检查样例。
