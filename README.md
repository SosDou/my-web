# 我的个人网站

这是我的个人网站，用于发布技术文章和提供浏览器工具。网站支持简体中文和美式英语，以及浅色、深色和跟随系统主题。[官方网站](https://www.mikurin.fun)

项目使用 Next.js App Router、React、TypeScript 和 Tailwind CSS，通过 OpenNext 部署到 Cloudflare Workers。

## 快速启动

在仓库根目录使用 Node.js 22.13 或更高的 22.x 版本运行以下命令。

```sh
npm ci
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)。环境、构建和排查步骤见[快速上手](docs/getting-started.md)。

## 项目目录

| 目录 | 用途 |
| --- | --- |
| [app/](app/README.md) | 页面、路由、共享布局、Metadata 和全局样式 |
| [components/](components/) | 站点外壳、业务模块和通用 UI |
| [i18n/](i18n/README.md) | 语言配置、翻译加载与字典 |
| [config/](config/) | 站点配置 |
| [lib/](lib/) | 共享函数 |
| [public/](public/) | 静态资源 |
| [scripts/](scripts/) | 项目检查脚本 |
| [docs/](docs/README.md) | 系统级技术文档 |

## 项目文档

架构、开发规范、设计系统和部署说明见[文档索引](docs/README.md)。组件与业务工具的说明见[模块索引](docs/README.md#模块索引)。
