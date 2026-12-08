# EEG to Hypnogram

参见[模块索引](../../docs/README.md#模块索引)和[应用与路由](../../app/README.md)。

[EEG 工具页](../../app/%5Blang%5D/tools/eeg-to-hypnogram/page.tsx)在浏览器内读取 EDF 并运行睡眠分期，生成可预览、下载的 Hypnogram CSV。EDF 通过消息传给同页 Web Worker，项目没有上传 EDF 的服务器接口。首次使用需要加载站点提供的推理资源。「离线推理」指文件处理与模型计算在本地完成。

## 组件与数据流

| 文件 | 职责 |
| --- | --- |
| [edf-offline-tool.tsx](edf-offline-tool.tsx) | `EdfOfflineTool` 接收 `eegToHypnogram` 字典及面包屑，管理文件选择、触发推理、状态提示和 `hypnogram.csv` 下载 |
| [use-edf-prediction.ts](use-edf-prediction.ts) | 校验 EDF，维护选中文件、运行状态和 Worker 生命周期 |
| [hypnogram-csv.ts](hypnogram-csv.ts) | 解析预测 CSV，返回标准化的时间段或具体的校验错误 |
| [hypnogram-painter.tsx](hypnogram-painter.tsx) 与 [hypnogram-painter.css](hypnogram-painter.css) | 绘制睡眠阶段 SVG、时间轴及无障碍描述，提供小屏横向滚动 |
| [description.tsx](description.tsx) 与 [description.module.css](description.module.css) | 渲染模型说明及上游仓库链接 |

1. 用户选择文件。`useEdfPrediction()` 接受扩展名为 `.edf`（忽略大小写）、大小大于 0 且不超过 500 MiB 的文件。文件内容读取和解析发生在 Worker/WASM 阶段。
2. 开始时由 Hook 创建或复用 Worker，发送 `{ type: "predict", file }`。Worker 上报模型加载、文件读取和推理三段进度。运行中，页面禁用文件选择和推理按钮。
3. Worker 启动 WASM，下载 gzip 模型并通过 `DecompressionStream("gzip")` 解压到 WASM 虚拟文件系统。EDF 写入临时文件，`RunEegPrediction` 执行 EDF 解析、EEG 特征处理和随机森林分期预测。
4. Worker 返回 CSV 或错误，再清理临时输入、输出文件。已载入模型留在当前 Worker 中供后续推理复用。Hook 在组件卸载时终止 Worker。页面绘制 CSV，并用 Blob 提供下载。

## CSV 与图表

```csv
epoch_index,start_seconds,duration_seconds,stage_id,stage
0,0,30,0,W
1,30,30,2,N2
```

上面是格式示例。解析要求列名与顺序一致，至少有一行数据。时间段索引为非负整数，起始秒数非负且按行不递减，时长为大于零的有限值，结束时间也必须有限。阶段编号 0–4 依次对应 `W`、`N1`、`N2`、`N3`、`REM`，名称比较忽略大小写。解析按行工作，支持单行引号字段并忽略空行，允许时间间隔或重叠。

图表以首段起始和最晚结束时间为范围，连续时间段绘制阶梯线，有时间间隔时断开。窗口内纵轴从上至下为 `W`、`REM`、`N1`、`N2`、`N3`。

## 静态资源

| 资源 | 运行时用途 |
| --- | --- |
| [eeg-inference.worker.js](../../public/eeg-to-hypnogram/eeg-inference.worker.js) | 接收文件、加载模型与 WASM、转发进度和结果 |
| [eeg_inference.js](../../public/eeg-to-hypnogram/eeg_inference.js) | 自动生成的 WASM 加载器与胶水代码 |
| [eeg_inference.wasm](../../public/eeg-to-hypnogram/eeg_inference.wasm) | EDF 解析、特征处理与睡眠分期推理 |
| [sleep_rf.srf.gz.bin](../../public/eeg-to-hypnogram/sleep_rf.srf.gz.bin) | gzip 压缩的随机森林模型，运行时解压为虚拟文件 `/models/sleep_rf.srf` |

浏览器通过同源的 `/eeg-to-hypnogram/` 路径获取运行产物。工具页注明模型用于非诊断场景，并链接到[上游 EEG to Hypnogram 仓库](https://github.com/SosDou/eeg-to-hypnogram)。

## 故障排查

若模型加载失败，检查四项静态资源的响应及浏览器的 Worker、WebAssembly、`DecompressionStream` 支持。推理 Worker 返回的底层错误可包含中文。
