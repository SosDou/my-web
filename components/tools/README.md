# 工具列表

参见[模块索引](../../docs/README.md#模块索引)和[应用与路由](../../app/README.md)。

[`tools.tsx`](tools.tsx) 导出服务端组件 `Tools({ params })`，由[工具列表路由](../../app/%5Blang%5D/tools/page.tsx)使用。组件读取 `tools` 字典，渲染面包屑、标题和工具列表。每个条目对应一条带语言前缀的链接及本地化简介。

当前收录 [WGS-84 与 GCJ-02 坐标转换](../wgs84-gcj02/README.md)和 [EEG to Hypnogram](../eeg-to-hypnogram/README.md)。新增工具时，建立[独立页面](../../app/README.md#新增与维护页面)，在各语言的 `tools` 字典维护列表条目所需的文案，在数组中登记路由，并检查[页脚](../footer/README.md)的工具链接。
