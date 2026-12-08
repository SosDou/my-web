# 项目文档

本目录维护跨模块的技术文档。页面、国际化和组件的实现说明与对应源码放在一起。项目定位和最短启动命令见[项目首页](../README.md)。

## 系统文档

| 文档 | 内容 |
| --- | --- |
| [快速上手](getting-started.md) | 环境准备、本地启动、构建和启动问题 |
| [系统架构](architecture.md) | 目录职责、模块依赖、路由和数据流 |
| [开发规范](development.md) | 开发流程、代码组织、检查命令和文档维护 |
| [设计系统](design-system.md) | 全局设计令牌、主题、排版、布局和交互 |
| [部署指南](deployment.md) | OpenNext 构建、Cloudflare Workers 配置、发布和验证 |

首次接触仓库时，按[快速上手](getting-started.md)启动项目，再读[系统架构](architecture.md)和[开发规范](development.md)。

| 开发任务 | 从这里开始 |
| --- | --- |
| 新增页面、文章或工具 | [应用与路由](../app/README.md)，再读对应的列表或业务模块 |
| 增加语言或修改文案 | [国际化](../i18n/README.md)，涉及菜单时再读[语言切换器](../components/language-switcher/README.md) |
| 修改样式或复用组件 | [设计系统](design-system.md)和[通用 UI](../components/ui/README.md) |
| 构建或发布站点 | [部署指南](deployment.md) |

## 模块索引

### 应用入口与国际化

- [应用与路由](../app/README.md)
- [国际化](../i18n/README.md)

### 页面内容

- [文章列表](../components/articles/README.md)
- [工具列表](../components/tools/README.md)
- [设计语言展示页](../components/design-language/README.md)

### 业务工具

- [EEG to Hypnogram](../components/eeg-to-hypnogram/README.md)
- [WGS-84 与 GCJ-02](../components/wgs84-gcj02/README.md)

### 站点外壳

- [顶部导航栏](../components/navbar/README.md)
- [页脚](../components/footer/README.md)
- [语言切换器](../components/language-switcher/README.md)
- [主题切换器](../components/theme-switcher/README.md)

### 通用组件

- [通用 UI](../components/ui/README.md)
