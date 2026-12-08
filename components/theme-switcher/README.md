# 主题切换器

参见[模块索引](../../docs/README.md#模块索引)和[设计系统](../../docs/design-system.md)。

## 入口与状态

- [theme-initializer.tsx](theme-initializer.tsx) 由[根布局](../../app/README.md#layout-与渲染)挂载，通过 `useServerInsertedHTML` 注入首屏脚本。脚本读取已保存的主题，缺省时使用 `prefers-color-scheme`，在首次绘制前为 `html` 设置 `data-theme`。
- [theme-switcher.tsx](theme-switcher.tsx) 提供服务端入口 `ThemeSwitcher({ params })`。它加载 `themeSwitcher` 文案，并向[客户端组件](theme-switcher-client.tsx)传入字符串。
- 客户端通过 `useSyncExternalStore` 读取偏好，支持 `light`、`dark` 和 `system`。偏好写入 `localStorage.theme`，通过 `theme-change` 通知当前标签页，并通过 `storage` 事件同步其他标签页。只有跟随系统时才监听系统配色变化。

`data-theme` 最终值为 `light` 或 `dark`，由全局样式、Tailwind、Shiki 代码配色和地图样式使用。首屏脚本在浏览器禁止读取本地存储时会使用系统配色，客户端菜单的读写当前仍依赖本地存储。

## 菜单与验证

菜单用原生 `details` / `summary` 展开，主题项以 `menuitemradio` 表示选中状态。选择主题或点击菜单外部时关闭菜单。验证时切换三种模式，在两张标签页检查同步，并刷新页面确认首屏与所选模式一致。
