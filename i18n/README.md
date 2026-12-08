# 国际化

参见[项目文档](../docs/README.md)和[应用与路由](../app/README.md)。

## 语言和回退

[`i18n/config.ts`](config.ts) 中的 `localeConfig` 集中声明 URL 语言段、菜单名称、HTML 语言和可匹配的浏览器语言。语言类型、语言列表和映射由配置派生。

| URL 语言段 | 菜单名称 | HTML 语言 | 浏览器匹配值 |
| --- | --- | --- | --- |
| `cn-zh` | 简体中文 | `zh-CN` | `zh-cn`、`zh-sg`、`zh-hans` |
| `us-en` | English | `en-US` | `en-us` |

1. [Middleware](../middleware.ts) 优先保留 URL 中已存在的有效语言段。配置的 matcher 跳过 API、Next.js 静态资源和图片路径，以及带点的路径。
2. 对未带有效语言段且命中 matcher 的请求，[getLocale](utils/get-locale.ts) 优先读取有效的 `NEXT_LOCALE` Cookie，随后按 `Accept-Language` 的原始顺序读取第一个可匹配的语言。浏览器标签转小写，首个下划线被替换为连字符。
3. 匹配不到时使用默认语言 `us-en`。Middleware 在原路径前加语言段并重定向，保留 URL 的查询参数。

[`translation(params, namespace)`](translation.ts) 使用路由语言直接加载字典。函数收到无效语言时调用 `notFound()`，字典未实现逐条回退。请求头匹配使用已配置的完整标签，忽略 `q` 权重，单独的 `zh` 或 `en` 当前没有映射。

## 字典、命名空间与插值

字典按 [cn-zh](dictionaries/cn-zh/) 和 [us-en](dictionaries/us-en/) 分目录。文件采用 camelCase 命名，例如 `eegToHypnogram.json`，文件名（去掉扩展名）对应命名空间。[`dictionaries/types.ts`](dictionaries/types.ts) 从 `us-en` 字典推导 `Dictionary` 类型，加载表对每种语言和命名空间使用独立的动态导入。

[`utils/interpolate.ts`](utils/interpolate.ts) 递归处理字符串、数组和对象中的 `{{variable}}`，找不到值时保留原占位符。`translation()` 提供来自 [siteConfig](../config/site.ts) 的 `{{myName}}`。局部运行时占位符按调用组件的规则填充，例如部分图表使用单花括号 `{count}`。修改时保留各语言间一致的占位符。

## 修改翻译或新增语言

1. 新增字段时更新每个语言目录下相同命名空间的 JSON，保证键、值类型与占位符一致。调用方通过 `translation(params, "namespace")` 读取，客户端组件接收所需字段。
2. 新增命名空间时，在每个语言目录添加同名 JSON，并同时更新 [`Dictionary`](dictionaries/types.ts) 和[加载表](translation.ts)。
3. 新增语言时，在 [`localeConfig`](config.ts) 补全 `locale`、`label`、`htmlLang` 和 `browserLocales`，按现有字典结构创建语言目录，并在加载表注册完整命名空间。
4. 运行 `node scripts/check-i18n.mjs` 和[代码质量检查](../docs/development.md#代码质量检查)。直接访问新语言路由，验证菜单名称、HTML `lang`、Metadata 与 Sitemap。

## 语言切换与持久化

当前页面的语言由 URL 前缀决定。[语言切换器](../components/language-switcher/README.md) 使用配置渲染菜单并导航到对应前缀，当前实现没有写入 `NEXT_LOCALE`。Cookie 读取只参与需要语言重定向的请求。
