# AlgoPilot 算法可视化与智能代码辅助平台

## 项目定位

面向算法学习、刷题训练和面试讲解的一体化平台。项目既能动态展示经典算法的执行过程，也能提供 AI 题解生成和代码审查能力，帮助学习者从“看懂算法”进一步走到“写出代码、检查代码”。

## 技术栈

- 后端：Python、Flask
- 前端：HTML、CSS、JavaScript
- 可视化：原生 DOM、CSS Grid、SVG、表格热力展示
- AI 能力：PyTorch、Transformers、开源 LLM 可选接入

项目不依赖外部 CDN，前端资源全部在本地，适合离线演示和答辩现场展示。

## 功能总览

- 15 个经典算法的精确逐步可视化播放。
- OI Wiki 目录中所有待扩展算法均支持概念级可视化，可打开、播放并加入控制台。
- AI 题解生成器：输入题目描述，生成题意理解、核心思路、复杂度、C++ 和 Python 参考代码。
- AI 代码风格检查器：输入 Python/C++ 代码，检查潜在 bug、边界条件、复杂度和可读性问题。
- 支持本地开源模型接入；未配置模型时自动使用规则兜底模式，保证现场稳定演示。
- OI Wiki 风格算法目录，支持分类筛选、搜索和一键打开已实现算法。
- 推荐学习路线：入门路线、图论路线、字符串路线、答辩演示路线。
- 演示模式：自动按答辩路线切换算法并播放执行过程。
- 参数预设：每个算法提供简单、边界、复杂三类场景。
- Dashboard：展示已实现算法数、目录条目数、覆盖类别和推荐路线。
- 深色模式：支持亮色/深色主题切换，并使用 localStorage 保存偏好。
- 复杂度对比：汇总已实现算法的复杂度和适用场景。
- 讲解面板：展示核心思想、复杂度和适用场景。
- 伪代码同步高亮：随着执行步骤自动高亮对应伪代码行。
- 源码同步高亮：支持 C++、Python、JavaScript 多语言核心代码片段，并随执行步骤同步高亮。
- 题目案例绑定：每个算法绑定真实 OJ 题目链接、题意摘要、可视化样例和 C++ AC 代码。
- 本地案例保存：使用 localStorage 保存、载入和删除自定义案例。
- 控制台快捷算法：支持从目录添加算法到控制台，也支持从快捷区删除算法。
- 快捷键控制：Space 播放/暂停，方向键切换步骤，R 重新生成，D 演示模式，Esc 关闭弹窗。
- 导出工具：支持导出当前截图、步骤 JSON 和 Markdown 运行报告。

## 算法目录设计

算法选择参考了 [OI Wiki](https://oi-wiki.org/) 中的算法基础、搜索、动态规划、字符串、数据结构、图论、数学和计算几何等分类。

平台采用三层结构：

- 精确执行器：当前已经可以播放真实执行过程的算法。
- 概念可视化：目录中尚未做成后端执行器的算法，也能以阶段流转方式展示核心思想。
- AI 代码助手：围绕算法题解生成和代码审查提供大模型能力。

## 已实现可视化算法

1. A* 寻路算法
   - 支持调整地图大小、障碍比例、随机种子。
   - 支持手动编辑地图，点击网格绘制障碍、设置起点和终点。
   - 展示 open set、closed set、当前节点和最终路径。

2. 0/1 背包动态规划
   - 支持调整物品数量和背包容量。
   - 支持手动输入物品重量和价值。
   - 展示 DP 表格逐格更新过程。

3. 并查集连通性
   - 支持调整节点数量。
   - 支持手动输入 union 边集合。
   - 展示 union、find、路径压缩和集合合并结果。

4. Dijkstra 最短路
   - 支持随机带权图和自定义带权边。
   - 展示优先队列、已确定节点、松弛边和当前最短路径。

5. 拓扑排序
   - 支持随机 DAG 和自定义有向边。
   - 展示入度数组、队列变化、输出序列和环检测提示。

6. KMP 字符串匹配
   - 支持自定义文本串和模式串。
   - 展示前缀函数 pi 数组构造、失配回退和匹配位置。

7. 快速排序
   - 支持随机数组和自定义数组。
   - 展示分治区间、基准元素、扫描位置、交换和归位过程。

8. BFS 广度优先搜索
   - 支持随机图和自定义无向边。
   - 展示队列、层次扩展、访问顺序和当前检查边。

9. DFS 深度优先搜索
   - 支持随机图和自定义无向边。
   - 展示栈、深度优先访问顺序和分支推进过程。

10. 二分查找
    - 支持随机有序数组和自定义数组。
    - 展示 lo、hi、mid 的区间收缩和命中/失败结果。

11. 归并排序
    - 支持随机数组和自定义数组。
    - 展示分治拆分、双指针比较和合并写回。

12. Trie 字典树
    - 支持自定义单词集合和查询单词。
    - 展示字符节点创建、前缀共享、终止节点和查询路径。

13. 树状数组 Fenwick Tree
    - 支持随机数组和自定义数组。
    - 展示 lowbit 跳转、tree 数组构建和前缀和查询。

14. Kruskal 最小生成树
    - 支持随机带权图和自定义带权边。
    - 展示边权排序、并查集判环、选边和总权重变化。

15. 埃拉托斯特尼筛法
    - 支持调整筛选上界。
    - 展示素数发现、倍数标记和最终素数表。

## 运行方式

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python smoke_test.py
python app.py
```

也可以直接使用脚本：

```bash
./run.sh
```

打开：

```text
http://127.0.0.1:5001
```

## AI 代码助手

点击页面顶部 Dashboard 中的 `AI 代码助手` 按钮即可打开。

默认情况下平台运行在规则/RAG 兜底模式，无需 GPU、无需下载模型，也能稳定生成结构化题解和代码审查建议。当前 AI 模块包含：

- 题型识别：根据关键词和题面特征识别图论、动态规划、字符串、并查集等类型。
- RAG 知识库检索：从 `data/assistant_knowledge.json` 检索相关算法卡片，增强题解提示词。
- 结构化题解生成：输出题意、思路、步骤、正确性、复杂度、边界情况、C++/Python 代码。
- 规则 + 模型混合审查：先用静态规则发现高风险 bug，再用本地模型补充语义审查。
- 样例运行：支持 Python 代码限时运行，展示 stdout、stderr 和返回码。
- 对比输出：展示基础模板、RAG 增强和本地模型可用状态的差异。

如果希望接入本地开源模型，可安装可选依赖：

```bash
pip install -r requirements-ai.txt
```

然后设置模型名称：

```bash
export CODE_ASSISTANT_MODEL="Qwen/Qwen2.5-Coder-0.5B-Instruct"
python app.py
```

推荐优先尝试小参数代码模型，避免普通电脑显存或内存不足。模型加载失败时，系统会自动回退到规则兜底模式。

### LoRA 深度优化

项目提供了 LoRA 微调脚手架和少量示例数据，便于后续把“算法题解生成器”做成个人项目亮点。训练数据位于：

```text
data/lora_train.jsonl
```

训练命令示例：

```bash
pip install -r requirements-ai.txt
python scripts/train_lora.py \
  --model Qwen/Qwen2.5-Coder-0.5B-Instruct \
  --data data/lora_train.jsonl \
  --output models/lora-algo-assistant \
  --max-steps 80
```

启动时加载基础模型和 LoRA Adapter：

```bash
export CODE_ASSISTANT_MODEL="Qwen/Qwen2.5-Coder-0.5B-Instruct"
export CODE_ASSISTANT_LORA="models/lora-algo-assistant"
python app.py
```

如果本机没有 GPU，也可以只展示训练脚本、数据格式和 Adapter 接入逻辑；系统仍会自动回退到规则/RAG 模式，保证项目可运行。

可选浏览器交互测试：

```bash
pip install playwright
python -m playwright install chromium
python scripts/browser_smoke.py
```

## 运行截图

![算法可视化平台截图](static/screenshots/algorithm-platform.png)

生成新的截图和 GIF：

```bash
pip install playwright pillow
python -m playwright install chromium
python scripts/capture_assets.py
```

生成后会得到：

- `static/screenshots/algorithm-platform.png`
- `static/screenshots/algorithm-demo.gif`

`algorithm-demo.gif` 为可选素材，生成后可在 GitHub README 中展示动态效果。

## 项目亮点

- 内置 OI Wiki 风格算法目录，按算法基础、搜索、动态规划、字符串、数据结构、图论、数学等类别整理。
- 后端不只返回最终结果，而是返回算法执行中的每一步状态。
- 所有目录条目均可视化：15 个精确执行器 + 目录其余条目的概念级可视化。
- 集成 AI 题解生成和代码审查，支持题型识别、RAG 检索增强、Transformers 开源模型和 LoRA Adapter，也支持无模型兜底演示。
- 前端支持播放、暂停、上一步、下一步和速度调节。
- 支持答辩演示模式、学习路线、参数预设、伪代码同步高亮和算法讲解面板。
- 支持 Dashboard、复杂度对比、深色模式、多语言源码同步高亮、真实题目案例绑定、本地案例保存和可配置快捷算法。
- 支持导出截图、步骤 JSON 和 Markdown 报告，方便整理 GitHub、博客和答辩材料。
- 支持随机生成和手动自定义两种输入方式，便于课堂演示和面试讲解。
- 纯本地前端可视化，不依赖 D3/ECharts CDN，网络不稳定时也能运行。
- 已完成 15 个精确可播放算法，覆盖搜索、图论、字符串、排序、动态规划、数据结构和数论等典型算法思想。

## 接口文档

详见 [docs/API.md](docs/API.md)。

## 技术博客

博客草稿见：

```text
../blog/基于Flask和JavaScript的算法可视化平台.md
```

## 简历描述

设计并实现 AlgoPilot 算法可视化与智能代码辅助平台，基于 Flask 提供算法步骤 API 和 AI 代码助手 API，前端使用原生 JavaScript、CSS Grid 和 SVG 展示 A*、BFS、DFS、Dijkstra、拓扑排序、Kruskal、0/1 背包、KMP、Trie、快速排序、归并排序、二分查找、树状数组、并查集、埃氏筛等 15 个经典算法的执行过程，并为 OI Wiki 风格目录中的其他算法提供概念级可视化。项目集成基于 PyTorch/Transformers 的开源 LLM 可选接入，支持题型识别、RAG 知识库增强、算法题解生成、C++/Python 参考代码生成、规则与模型混合代码审查、Python 样例运行和 LoRA Adapter 微调接入；无模型环境下自动降级到规则/RAG 兜底模式，保证离线演示稳定性。
