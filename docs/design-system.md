# 设计系统

[项目文档](README.md)

设计语言页面以「清晰、间距、一致」描述站点的设计原则。根据标题、正文和标签的用途建立层级，使用固定的间距尺度，并让文章、工具与导航共用视觉参数。页面的展项与维护方式见[设计语言模块](../components/design-language/README.md)。原则文案见[展示页字典](../i18n/dictionaries/cn-zh/designLanguage.json)。

## 设计令牌

[`app/design-tokens.css`](../app/design-tokens.css) 按基础、语义、组件三层维护 CSS 变量。基础令牌定义间距、排版、品牌色、圆角、阴影、动效和层级。语义令牌表达前景、表面、边框、正文间距等用途。组件令牌定义按钮、输入框、卡片、对话框和弹出层的尺寸与样式。

[`app/global.css`](../app/global.css) 定义浅色与深色主题的 `--color-*` 值以及共用页面类。[`tailwind.config.ts`](../tailwind.config.ts) 将令牌暴露为 `px-ds-page`、`gap-ds-stack`、`text-ds-body`、`shadow-ds-popover` 等工具类。兼容变量如 `--background` 和 `--ring` 供现有 Tailwind 和 shadcn/Base UI 样式使用。

## 色彩与主题

- 品牌主色为 `#55CDFC`，辅助色为 `#F7A8B8`，坐标对比图使用这两个品牌色。悬停、柔和背景和强调色由同组令牌表达。
- 浅色主题使用白色主背景和浅灰次级背景。深色主题使用 OLED 黑色主背景和深灰次级背景。正文、边框、浮层和状态颜色随主题更新。
- Tailwind 的 `dark:` 变体及全局主题样式使用 `data-theme="dark"`。首屏初始化与用户偏好机制见[主题切换器](../components/theme-switcher/README.md)。

## 字体与排版

默认字体通过 `--ds-font-sans` 使用系统无衬线字体栈，等宽字体令牌为 `--ds-font-mono`。字重为 regular 400、medium 500、semibold 600 和 bold 700。

| 用途 | 字号 / 行高 |
| --- | --- |
| Caption、Label | 12 / 16 px |
| 小正文、代码 | 14 / 20 px、14 / 22 px |
| 正文、副标题 | 16 / 24 px |
| 文章正文 | 16 / 28 px |
| 大正文 | 18 / 28 px |
| 小、中、大标题 | 20 / 28 px、24 / 32 px、32 / 40 px |
| 展示标题 | 40 / 48 px |

## 间距、形状与响应式布局

- `--ds-space-*` 后缀表示 CSS 像素。语义间距区分控件间距、行内间距、堆叠、卡片、章节和页面内边距。
- 常用圆角为 4、8、12 px，另有直角、2 px 和全圆角。卡片阴影令牌当前为 `none`，下拉菜单和弹出层用较小阴影，对话框使用主题浮层阴影。
- `.page-container` 以 1280 px 为宽度上限并居中，`.page-shell` 提供纵向留白。文章和列表的阅读宽度上限是 72ch。`.tool-body` 使用纵向居中布局，工具操作区可换行。
- 页面水平内边距为 16 px，在 640 px 和 1024 px 两处上调至 24 px 和 32 px。卡片及章节间距也随令牌变化。窄屏导航高度为 56 px。
- 长链接与标题可换行，文章代码、公式和表格有按需横向滚动样式。组件专属布局见[通用 UI](../components/ui/README.md)。

## 组件状态、动效与无障碍

按钮复用 [Button](../components/ui/button.tsx) 的变体和尺寸。用令牌匹配背景、文字、边框和焦点颜色，沿用组件已有的悬停、禁用与无效状态。卡片、列表和浮层分别使用对应的表面、边框和阴影令牌。

动效令牌为 120、180、240 ms。已实现的交互包括列表悬停过渡和设计语言页面的动效样例。`prefers-reduced-motion: reduce` 对全局列表背景过渡和展示页样例有专门规则。

全局使用 `:focus-visible` 提供键盘焦点提示。导航、面包屑和交互控件沿用本地化的可访问名称，图表提供标题与描述。验证 UI 改动时同时检查键盘焦点、浅深主题、窄屏和减少动态效果偏好。
