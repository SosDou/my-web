# WGS-84 与 GCJ-02

参见[模块索引](../../docs/README.md#模块索引)和[通用 UI](../ui/README.md)。

本模块同时服务于[坐标系文章](../../app/%5Blang%5D/articles/wgs84-gcj02/page.tsx)和[坐标转换工具](../../app/%5Blang%5D/tools/wgs84-gcj02/page.tsx)。文章展示坐标差异、公式、代码示例、可交互地图和偏移曲面。工具执行双向转换，反向模式可显示迭代过程。

## 源码与接口

| 文件 | 职责 |
| --- | --- |
| [transform.ts](transform.ts) | 正向转换、迭代反向转换、范围和参数校验 |
| [coordinate-converter.tsx](coordinate-converter.tsx) | 坐标输入、方向切换、反向参数、结果、迭代状态和复制操作 |
| [wgs84-gcj02.tsx](wgs84-gcj02.tsx) | 将正文、目录、KaTeX 公式、代码示例和可视化组织成文章 |
| [formulas.ts](formulas.ts) | 文章展示的 LaTeX 公式与推导 |
| [codes.tsx](codes.tsx) | 文章中的 TypeScript、Python、C++、C、Dart、Java 示例与语言选择界面 |
| [coordinate-comparison-map.tsx](coordinate-comparison-map.tsx) | 将每次选点转换成一组 WGS-84 和 GCJ-02 标记 |
| [coordinate-offset-surface.tsx](coordinate-offset-surface.tsx) | 通过 React Three Fiber / Three.js 在范围内采样，经度和纬度偏移分别显示为可旋转曲面 |

## 转换规则

计算函数参数顺序为 `(lat, lng)`，单位为度，结果为 `{ lat, lng }`。地图组件使用经度在前的元组，接入时在两种表示之间显式转换。

- `wgs84ToGcj02(lat, lng)` 先检查 `CHINA_BBOX`。范围内，以经度 105°、纬度 35° 为参考计算平面偏移量，通过多项式、平方根和正弦项构成扰动，再用椭球参数将偏移修正为经纬度角差并加回原坐标。
- `gcj02ToWgs84WithProgress(lat, lng, maxIterations?, threshold?)` 以输入作为初值，反复计算正向转换后的误差，并从估计值中减去对应误差。两轴绝对误差均小于阈值时判为收敛。结果包含坐标、逐步误差与 `converged`。默认上限 10 次，合法范围为 1 至 100 次的整数。默认阈值为 `1e-7` 度，合法区间为 `(0, 1]` 度。
- `gcj02ToWgs84(lat, lng)` 使用默认参数，只返回最终坐标。达到迭代上限时，保留最后一次估计。需要判断是否收敛时使用带进度的接口。
- `CHINA_BBOX` 是经度 72.004° 至 137.8347°、纬度 0.8293° 至 55.8271° 的含边界矩形。判断只覆盖矩形，边界附近要按实现验证。矩形之外返回原值，反向进度为空且 `converged` 为 `false`。

完整的偏移函数、椭球参数、正反向计算公式和示例以 [transform.ts](transform.ts)、[formulas.ts](formulas.ts) 与 [codes.tsx](codes.tsx) 为准。修改计算逻辑时同步检查文章公式与各语言示例，避免把工具的可配置参数误写进只展示默认流程的示例。

## 页面交互与验证

工具表单要求经纬度为有限数值，纬度在 ±90° 以内、经度在 ±180° 以内。反向参数由界面校验后传给转换函数。切换方向时，已有结果可作为新输入。正向默认显示 8 位小数，反向根据阈值显示 8 至 15 位小数。工具标签来自 `tools.wgs84Gcj02`，文章及可视化专用标签来自 `wgs84Gcj02`，地图和窗口的通用文案分别来自 `map` 和 `visualizationWindow`。

对比地图默认从深圳坐标开始，使用两个品牌色区分正向转换前后的标记。偏移曲面的高度和颜色按单个视图中该轴偏移的最小值与最大值归一化，数值以度表示。两个视图的色标应各自解读。

在两个语言路由下分别验证范围内外坐标、临界输入、无效输入、反向参数、收敛状态和复制。文章页同时检查标点、代码语言切换、经纬度曲面切换和视图重置。
