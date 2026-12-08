# 语言切换器

参见[模块索引](../../docs/README.md#模块索引)和[国际化](../../i18n/README.md)。

[`LanguageSwitcher({ params })`](language-switcher.tsx) 由[顶部导航栏](../navbar/README.md)调用。服务端加载 `languageSwitcher` 文案，将语言配置、触发器名称和菜单名称传给 [`LanguageSwitcherClient`](language-switcher-client.tsx)。

客户端使用原生 `details` / `summary`，点击菜单外部关闭展开项，与[主题切换器](../theme-switcher/README.md)共用 `navbar-menu` 分组。每个选项使用 Next.js Link，按 HTML 语言配置设置 `lang` 和 `hrefLang`。

切换以 `usePathname()` 为基础，仅替换第一个路径段，因此可跳到另一种语言的同一内容页。链接当前只包含路径，查询串和片段不会带入。偏好持久化和无前缀请求的处理见[国际化](../../i18n/README.md#语言切换与持久化)。
