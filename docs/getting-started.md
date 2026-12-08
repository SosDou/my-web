# 快速上手

[项目文档](README.md)

## 环境与安装

准备 Node.js 22.13 或更高的 22.x 版本，以及 Node.js 随附的 npm。Node.js 22.13 覆盖当前锁文件中 Wrangler 和 ESLint 传递依赖的最低 22.x 要求。依赖版本以 [package-lock.json](../package-lock.json) 为准。

在仓库根目录运行以下命令。

```sh
node --version
npm --version
npm ci
npm run dev
```

当前应用在本地启动时无需配置项目专用环境变量。Cloudflare 环境及发布身份验证见[部署指南](deployment.md)。

## 初始化验证

1. 打开 [http://localhost:3000](http://localhost:3000)，确认首页被重定向到支持的语言路径，并显示顶部导航和页脚。
2. 打开 `/cn-zh/articles`、`/us-en/tools` 和 `/cn-zh/design-language`，确认列表、界面文字和样式正常。
3. 在同一内容页操作语言和主题菜单。核对路径前缀、显示文案，以及刷新后保存的主题。
4. 使用[代码质量检查](development.md#代码质量检查)核对字典和代码。

## 本地生产构建

```sh
npm run build
npm run start
```

`build` 使用 Webpack 生成 Next.js 生产构建，`start` 启动它。开发脚本使用 Turbopack。需要通过 Cloudflare Workers 运行时验证时，使用[部署指南](deployment.md#构建与发布)中的 OpenNext 预览。

## 常见启动问题

| 现象 | 检查 |
| --- | --- |
| npm 报 Node.js 版本不兼容或找不到依赖 | 确认当前终端使用上述 Node.js 版本，在仓库根目录运行 `npm ci` |
| PowerShell 阻止执行 `npm.ps1` | 使用 `npm.cmd` 执行相同的命令 |
| 默认端口已占用 | 使用终端显示的地址，或运行 `npm run dev -- --port 3001` 指定空闲端口 |
| 首页跳到英语页面 | 请求可能命中了默认语言。用 `/cn-zh` 直接验证中文页面，规则见[国际化](../i18n/README.md) |
| 地图空白或推理无法初始化 | 分别检查底图网络请求和 EEG 静态资源，参见[通用 UI](../components/ui/README.md#地图)和[EEG 工具](../components/eeg-to-hypnogram/README.md) |
