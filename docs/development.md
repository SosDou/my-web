# 开发规范

[项目文档](README.md)

## 开发工作流

1. 按[快速上手](getting-started.md)安装依赖并启动开发服务器。
2. 从[应用路由](../app/README.md)找到页面入口，按[模块索引](README.md#模块索引)定位业务模块和源码。
3. 在页面中验证中英文、浅深主题和受影响的交互，完成对应的代码质量检查。
4. 在同一变更中更新受影响的模块说明或系统文档。

## 代码组织

- 路由目录和页面 URL 沿用 kebab-case，例如 `wgs84-gcj02`。组件与样式文件沿用相邻目录的 kebab-case 命名，Route、Layout 和 Metadata 文件使用 Next.js 的约定名称。
- `page.tsx` 负责 Metadata、路由参数和页面组合。业务界面及逻辑放在对应的 `components/<module>/`。通用组件放在 `components/ui/`，通用函数可放在 `lib/`。
- React 组件和组件类型沿用 PascalCase，函数、变量和属性沿用 camelCase。TypeScript 开启 `strict`，跨目录导入可使用 `@/` 指向项目根目录。配置见 [tsconfig.json](../tsconfig.json)。
- 页面和服务端组件通过 `translation(params, namespace)` 取词。只有交互、状态和浏览器 API 所在的边界需要 `"use client"`，传给客户端的文案可使用现有的字典类型。
- 全局视觉值取自[设计系统](design-system.md)。页面壳和共用布局类来自全局样式，局部样式沿用模块中的 CSS Modules 或其他现有样式文件。合并 Tailwind 类可用 [`cn()`](../lib/utils.ts)。
- 新增或更新文案时同步维护所有语言。字典命名、类型与插值见[国际化](../i18n/README.md)。

## 代码质量检查

```sh
npm run lint
node scripts/check-i18n.mjs
npm run build
```

[`eslint.config.mjs`](../eslint.config.mjs) 使用 Next.js Core Web Vitals 和 TypeScript 规则，未使用变量、`prefer-const` 为警告，`debugger` 为错误。`npm run lint:fix` 可应用自动修复，运行后检查差异。字典检查是独立脚本，覆盖命名空间、字段和占位符等一致性。开发时也可运行 `npx tsc --noEmit --incremental false` 单独检查类型。

当前 [package.json](../package.json) 未配置 `test` 脚本。业务回归按模块说明在本地验证。涉及部署运行时的变更走 [OpenNext 预览](deployment.md#构建与发布)。

## 新增页面或模块

1. 依据[应用路由](../app/README.md#新增与维护页面)增加页面和 Metadata。
2. 为页面或模块补齐[字典](../i18n/README.md)，并复用[通用 UI](../components/ui/README.md)及[设计令牌](design-system.md)。
3. 接入相应的[文章列表](../components/articles/README.md)或[工具列表](../components/tools/README.md)，检查导航、页脚和 Sitemap 的收录需求。
4. 在源码旁维护模块 README。跨模块的规范放在系统文档，模块 README 链接对应规范，并聚焦接口、数据流、约束和验证方式。

## 文档维护

按[项目文档索引](README.md)找到规范所在位置。新增模块时在[模块索引](README.md#模块索引)登记文档入口。代码行为变化时更新其所在文档，同一规范或业务规则在一处完整说明。文件移动或标题调整时核对 Markdown 相对链接、章节锚点和资源路径。
