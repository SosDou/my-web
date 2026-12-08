# 部署指南

[项目文档](README.md)

仓库配置的发布目标是 Cloudflare Workers，使用 OpenNext 适配 Next.js，使用 Wrangler 管理 Worker 和静态资源。本地 Node.js 和依赖要求见[快速上手](getting-started.md#环境与安装)。

## 构建与发布

在仓库根目录运行以下命令安装锁定依赖、构建并预览。

```sh
npm ci
npm run build:opennext
npm run preview
```

OpenNext 生成 `.open-next/worker.js` 和 `.open-next/assets`。预览通过 Wrangler 使用 Worker 运行时，访问命令输出的地址。Next.js 的 `build` 和 `start` 流程见[本地生产构建](getting-started.md#本地生产构建)。

预览通过后，使用有目标 Worker 发布权限的 Cloudflare 账号执行以下命令。已有 Wrangler 登录会话时可直接执行发布命令。

```sh
npx wrangler login
npm run deploy
```

生产发布入口为 `npm run deploy`。该脚本执行 `opennextjs-cloudflare deploy`，将已构建产物部署到当前 Cloudflare Worker。脚本定义见 [package.json](../package.json)。

需要单独上传 Worker 版本时使用 `npm run upload`，对应 Wrangler 的 `versions upload`。`npm run cf-typegen` 可根据配置生成 `cloudflare-env.d.ts`。

## 部署配置与环境

| 配置 | 当前用途 |
| --- | --- |
| [wrangler.jsonc](../wrangler.jsonc) | 声明 Worker 入口、兼容日期和 `nodejs_compat` 等兼容标志，绑定 `ASSETS`、`WORKER_SELF_REFERENCE` 和 `IMAGES` |
| [open-next.config.ts](../open-next.config.ts) | 使用 OpenNext Cloudflare 默认配置。R2 增量缓存示例保留在注释中 |
| [next.config.ts](../next.config.ts) | 初始化 OpenNext 的开发环境集成并关闭 Next.js 开发指示器 |
| [public/_headers](../public/_headers) | 为 `/_next/static/*` 静态资源配置一年有效期的 `immutable` 缓存 |
| [config/site.ts](../config/site.ts) | 提供站点正式域名与 URL，供 Metadata、Sitemap 和 Robots 使用 |

当前应用源码和 Wrangler 配置未声明必须设置的应用环境变量。发布需要独立的 Cloudflare 身份验证和目标账号权限。账号、Token 或其他部署凭据只应通过本地认证或部署平台的凭据配置提供。

生产域名 `www.mikurin.fun` 已绑定当前 Cloudflare Worker。仓库在 `wrangler.jsonc` 中将该域名声明为自定义域名，`WORKER_SELF_REFERENCE` 的服务名与 Worker 的 `name` 同为 `app-name`。

## 发布验证与排查

1. 从预览地址或站点域名访问首页，核对语言重定向及两个语言下的列表、工具和设计语言页。
2. 检查 `/robots.txt`、`/sitemap.xml` 和页面 canonical URL 使用的域名。Sitemap 收录范围见[应用与路由](../app/README.md#metadata-与-seo)。
3. 检查 `/_next/static/*` 资源是否加载且具有预期缓存响应头，并确认 EEG 工具的静态资源可从同源获取。[EEG 工具资源](../components/eeg-to-hypnogram/README.md#静态资源)
4. 发生 Worker 入口或静态资源缺失时，先重新执行 `npm run build:opennext` 并核对输出。遇到绑定或域名错误时，核对 Wrangler 认证的账号和 `wrangler.jsonc`。部署后页面可开但工具异常时，检查资源请求和 Worker 日志。

参考 [OpenNext 缓存](https://opennext.js.org/cloudflare/caching)和 [Cloudflare 静态资源响应头](https://developers.cloudflare.com/workers/static-assets/headers/)。
