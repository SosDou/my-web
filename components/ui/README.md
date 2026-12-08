# 通用 UI

参见[模块索引](../../docs/README.md#模块索引)和[设计系统](../../docs/design-system.md)。

## 按钮

[`Button`](button.tsx) 封装 Base UI Button，导出 `Button` 和 `buttonVariants`。支持 `default`、`outline`、`secondary`、`ghost`、`destructive`、`link` 变体，以及 `default`、`xs`、`sm`、`lg` 和对应的四档 `icon` 尺寸。支持焦点、禁用和无效状态，可通过 `className` 添加调用处样式。仅图标操作需要提供可访问名称。

下例沿用顶部导航中 Button 与 Next.js Link 的组合方式。

```tsx
import Link from "next/link";
import { Button } from "@/components/ui/button";

<Button render={<Link href={href} />} nativeButton={false} variant="ghost">
  {label}
</Button>
```

## 导航与内容

| 组件 | 接口与行为 |
| --- | --- |
| [Breadcrumb](breadcrumb.tsx) | 服务端组件。接收 `params`、可选的 `section`（`articles` 或 `tools`）及 `currentPage`。使用 `navbar` 字典构建路径，通过 `aria-current="page"` 标明当前项。 |
| [TableOfContents](table-of-contents.tsx) | 接收 `ariaLabel`、`title` 和 `items: { id, label, level }[]`，支持 1 至 3 级缩进，标题 ID 由调用方提供。在 1280 px 以下隐藏侧栏，在宽屏随正文滚动。 |
| [MathBlock](math-block.tsx) | 接收 LaTeX 字符串 `children`，用 KaTeX 输出展示模式的 HTML 和 MathML。禁用 KaTeX 的信任选项，公式容器可横向滚动。 |
| [CodeBlock](code-block.tsx) | 可组合 Header、Title、Actions、Content、Line、Footer 和 CopyButton。Content 支持 `language`、`wrap`、`lineNumbers` 和 `startLine`。[Shiki 封装](../../lib/highlighter.tsx)按需加载语法，使用浅深两套配色，高亮不可用时显示纯文本。CopyButton 接收 `value`，通过 Clipboard API 复制，并以状态图标和实时区域反馈成功。 |
| [VisualizationWindow](visualization-window.tsx) | 接收带 ID 的 `views`、本地化的 `translations` 和调用方提供的 `children`。`activeViewId` 用于受控模式，也可设 `defaultViewId`。通过 `onViewChange` 通知视图切换，只有支持重置的视图且传入 `onResetView` 时显示重置操作。 |

代码块默认复制提示为英文。可视化窗口提供 Tab 与面板的 ARIA 关联，当前视图切换由点击回调处理，源码未实现方向键切换。

## 地图

[`MapView`](map/map.tsx) 是对外地图组件，使用 MapLibre GL 的浏览器 Worker 与 OpenFreeMap 底图。传入 `labels`（`map` 命名空间），按需设置 `center`、`zoom`、`enableMarkers`、`markers`、`markerColor` 和 `markerFactory`。`center`、标点坐标及工厂函数参数统一使用 `[longitude, latitude]`。当前没有传入 `center` 时以 `[13.388, 52.517]` 初始化，定位回调没有更新中心。

- [map-marker.tsx](map/map-marker.tsx) 提供标点面板、标记和信息窗管理。开启标点模式后，点击可生成一组标记，撤销移除最后一组，清除移除全部。初始标记各自成组。
- [map-theme.tsx](map/map-theme.tsx) 观察 `html[data-theme]`，使用 OpenFreeMap 的 Positron 浅色样式或 Dark 深色样式。初始地图导航控件和地图实例的生命周期由 `MapView` 管理。

地图需要浏览器支持 WebGL 且能获取底图资源。坐标系标点工厂的用例见 [WGS-84 与 GCJ-02](../wgs84-gcj02/README.md)。
