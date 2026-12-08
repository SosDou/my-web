# 系统架构

[项目文档](README.md)

## 技术组成

站点基于 Next.js App Router、React 和 TypeScript。App Router 将 URL、共享 Layout 和页面 Metadata 对应到文件。默认由服务端组件组装页面，并向使用浏览器 API 或需要交互的客户端组件传递翻译文本和页面数据。Tailwind CSS、CSS 变量和局部 CSS 共同维护全站样式。

文章按用途使用 KaTeX、Shiki、MapLibre GL 和 Three.js。EEG 工具通过 Web Worker 调用 WebAssembly，在浏览器内完成计算。Cloudflare Workers 通过 OpenNext 运行站点，发布路径见[部署指南](deployment.md)。

## 目录与依赖

| 目录 | 职责与依赖 |
| --- | --- |
| [app/](../app/README.md) | 定义路由、根布局、页面组合和 Metadata，并引入全局样式 |
| [components/](README.md#模块索引) | 站点外壳、内容列表、业务工具和通用 UI。业务组件可复用通用 UI |
| [i18n/](../i18n/README.md) | 语言配置、请求语言识别、按命名空间加载字典和插值。页面和组件共用 |
| [config/site.ts](../config/site.ts) | 统一提供站点名称、正式域名和完整 URL，供页面 Metadata、SEO 和界面使用 |
| [lib/](../lib/) | 通用类名合并和代码高亮，供 UI 与业务组件复用 |
| [public/](../public/) | 浏览器图标、Cloudflare 资源响应头配置及 EEG 的 Worker、WASM 和模型等静态资源 |
| [scripts/](../scripts/) | 独立的字典一致性检查脚本 |

页面文件负责路由与业务组件组装，列表模块维护站内入口，业务模块拥有自己的输入校验、计算和状态。通用地图、目录、按钮等组件通过 props 或回调接收业务所需的数据。全局样式契约见[设计系统](design-system.md)。

## 路由和数据流

1. 请求先经过语言 Middleware。带有效语言前缀的路径继续匹配，其他符合条件的路径按[国际化规则](../i18n/README.md)重定向。
2. `app/[lang]/layout.tsx` 建立页面外壳和语言上下文。页面按路由参数加载对应命名空间的字典并组装组件。路由清单和渲染入口见[应用与路由](../app/README.md)。
3. 表单、地图、可视化和推理任务的交互状态由各客户端组件或 Hook 持有。主题偏好保存在浏览器，语言前缀表达当前页语言。详细行为见[主题切换器](../components/theme-switcher/README.md)和[国际化](../i18n/README.md)。
4. 坐标计算在客户端运行，地图底图来自外部服务。EEG 文件经 Worker 消息传递到浏览器内的 WASM 实例，结果以 CSV 传回前端。业务边界分别见[坐标转换](../components/wgs84-gcj02/README.md)和[EEG 工具](../components/eeg-to-hypnogram/README.md)。

目前应用的数据来源是代码内定义的列表、JSON 字典、静态资源和地图服务。在当前页面路径中未发现应用级状态库、数据库访问或业务 API 路由。
