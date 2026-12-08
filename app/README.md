# 应用与路由

参见[项目文档](../docs/README.md)和[系统架构](../docs/architecture.md)。

## 页面入口

站点使用 Next.js App Router。页面位于 `app/[lang]/`，`[lang]` 是动态语言段。无语言前缀的请求由 [Middleware](../middleware.ts) 处理，匹配和回退规则见[国际化](../i18n/README.md)。

| 路径 | 页面文件 | 内容模块 |
| --- | --- | --- |
| `/[lang]` | [page.tsx](%5Blang%5D/page.tsx) | 首页 Metadata 与共享布局。当前无独立正文 |
| `/[lang]/articles` | [articles/page.tsx](%5Blang%5D/articles/page.tsx) | [文章列表](../components/articles/README.md) |
| `/[lang]/articles/wgs84-gcj02` | [articles/wgs84-gcj02/page.tsx](%5Blang%5D/articles/wgs84-gcj02/page.tsx) | [坐标系文章、地图和偏移曲面](../components/wgs84-gcj02/README.md) |
| `/[lang]/tools` | [tools/page.tsx](%5Blang%5D/tools/page.tsx) | [工具列表](../components/tools/README.md) |
| `/[lang]/tools/eeg-to-hypnogram` | [tools/eeg-to-hypnogram/page.tsx](%5Blang%5D/tools/eeg-to-hypnogram/page.tsx) | [EEG to Hypnogram](../components/eeg-to-hypnogram/README.md) |
| `/[lang]/tools/wgs84-gcj02` | [tools/wgs84-gcj02/page.tsx](%5Blang%5D/tools/wgs84-gcj02/page.tsx) | [坐标转换工具](../components/wgs84-gcj02/README.md) |
| `/[lang]/design-language` | [design-language/page.tsx](%5Blang%5D/design-language/page.tsx) | [设计语言展示页](../components/design-language/README.md) |

## Layout 与渲染

多语言根布局 [layout.tsx](%5Blang%5D/layout.tsx) 依次挂载[主题初始化组件](../components/theme-switcher/README.md)、[顶部导航栏](../components/navbar/README.md)、`main.site-main` 和[页脚](../components/footer/README.md)。Layout 将语言段映射为 HTML 的 `lang` 属性，并统一引入 [global.css](global.css)、KaTeX 和 MapLibre GL 的样式。浏览器图标见 [public/favicon.ico](../public/favicon.ico)。

页面与 Layout 接收异步的 `params`，在服务端加载需要的翻译命名空间。页面可同时传入面包屑与翻译数据，例如文章详情将地图及可视化文案一起交给文章组件。浏览器内的状态和交互由业务模块中的客户端组件处理。

## Metadata 与 SEO

- 根布局使用 [siteConfig](../config/site.ts) 设置 `metadataBase`，并提供本地化默认标题、标题模板和描述。首页设置绝对标题，各页面通过 `generateMetadata` 设置自己的标题、描述和 canonical。
- [robots.ts](robots.ts) 提供 `/robots.txt`，允许爬虫抓取并给出 Sitemap 地址。
- [sitemap.ts](sitemap.ts) 按语言展开 `/sitemap.xml` 中的首页、工具列表、文章列表、设计语言页，加入对应的语言替代链接。文章详情和两个工具详情当前未列入 Sitemap。

## 新增与维护页面

1. 在对应的 `app/[lang]/` 子目录添加或修改 `page.tsx`，沿用 [`PageProps`](../i18n/config.ts) 的参数类型。
2. 按页面需要加载[字典](../i18n/README.md)并生成 Metadata，将业务 UI 和逻辑放在相应的组件模块。
3. 按页面用途更新列表入口、页脚或主导航，检查面包屑，并在需要被 Sitemap 收录时更新路由数组。
4. 直接打开两种语言的页面，验证站内导航、语言切换和 canonical URL。
