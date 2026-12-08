# 文章列表

参见[模块索引](../../docs/README.md#模块索引)和[应用与路由](../../app/README.md)。

[`articles.tsx`](articles.tsx) 导出服务端组件 `ArticlesList({ params })`，由[文章列表路由](../../app/%5Blang%5D/articles/page.tsx)使用。组件读取 `articles` 字典，渲染面包屑、页面标题和文章列表。每个条目包含带语言前缀的链接、标题和简介。

当前条目为 [WGS-84 与 GCJ-02](../wgs84-gcj02/README.md)。列表项在本文件内显式登记。新增文章时，建立相应的[页面](../../app/README.md#新增与维护页面)，在各语言的 `articles` 字典补充标题和简介，在数组中加入条目，并根据站内发现需求检查[页脚](../footer/README.md)是否需要链接。
