# API 文档

算法执行接口均使用 `POST`，请求体为 JSON，返回值包含 `steps`。前端根据 `steps[index]` 恢复每一步的数据结构状态并绘制。

AI 代码助手接口提供题型识别、RAG 增强题解生成、代码审查、模板对比和 Python 样例运行能力，未配置开源模型时会自动进入规则/RAG 兜底模式。

## 通用约定

- `seed`：随机种子，用于生成默认测试数据。
- `steps`：执行步骤数组，每个元素包含当前步骤所需的完整快照。
- 自定义输入优先级高于随机生成参数。

## 接口列表

| 接口 | 算法 | 主要参数 |
| --- | --- | --- |
| `/api/astar` | A* 寻路 | `size`, `obstacleRatio`, `start`, `goal`, `walls` |
| `/api/knapsack` | 0/1 背包 | `capacity`, `count`, `items` |
| `/api/union-find` | 并查集 | `nodes`, `pairs` |
| `/api/dijkstra` | Dijkstra | `nodes`, `source`, `target`, `edges` |
| `/api/toposort` | 拓扑排序 | `nodes`, `edges` |
| `/api/kmp` | KMP | `text`, `pattern` |
| `/api/quicksort` | 快速排序 | `count`, `array` |
| `/api/bfs` | BFS | `nodes`, `start`, `edges` |
| `/api/dfs` | DFS | `nodes`, `start`, `edges` |
| `/api/binary-search` | 二分查找 | `count`, `target`, `array` |
| `/api/merge-sort` | 归并排序 | `count`, `array` |
| `/api/trie` | Trie | `words`, `query` |
| `/api/fenwick` | 树状数组 | `count`, `array`, `prefix` |
| `/api/kruskal` | Kruskal | `nodes`, `edges` |
| `/api/sieve` | 埃氏筛 | `n` |
| `/api/assistant/status` | AI 助手状态 | 无 |
| `/api/assistant/solve` | 题解生成 | `problem`, `difficulty`, `problemType` |
| `/api/assistant/classify` | 题型识别 | `problem`, `problemType` |
| `/api/assistant/compare` | 输出对比 | `problem`, `difficulty`, `problemType` |
| `/api/assistant/review` | 代码审查 | `code`, `language` |
| `/api/assistant/test-python` | Python 样例运行 | `code`, `stdin`, `timeout` |

## 示例

### Dijkstra

```bash
curl -X POST http://127.0.0.1:5001/api/dijkstra \
  -H "Content-Type: application/json" \
  -d '{"nodes":5,"source":0,"target":4,"edges":[[0,1,2],[1,4,3],[0,2,9]]}'
```

### KMP

```bash
curl -X POST http://127.0.0.1:5001/api/kmp \
  -H "Content-Type: application/json" \
  -d '{"text":"ababcabcabababd","pattern":"ababd"}'
```

### Kruskal

```bash
curl -X POST http://127.0.0.1:5001/api/kruskal \
  -H "Content-Type: application/json" \
  -d '{"nodes":4,"edges":[[0,1,1],[1,2,2],[2,3,3],[0,3,10]]}'
```

### AI 题解生成

```bash
curl -X POST http://127.0.0.1:5001/api/assistant/solve \
  -H "Content-Type: application/json" \
  -d '{"problem":"给定非负权有向图，求源点到终点最短路。","difficulty":"中等","problemType":"图论最短路"}'
```

### AI 代码审查

```bash
curl -X POST http://127.0.0.1:5001/api/assistant/review \
  -H "Content-Type: application/json" \
  -d '{"language":"Python","code":"while True:\n    x = 1"}'
```

### AI 题型识别

```bash
curl -X POST http://127.0.0.1:5001/api/assistant/classify \
  -H "Content-Type: application/json" \
  -d '{"problem":"给定容量、重量和价值，求最大价值。","problemType":"自动识别"}'
```

### AI 输出对比

```bash
curl -X POST http://127.0.0.1:5001/api/assistant/compare \
  -H "Content-Type: application/json" \
  -d '{"problem":"给定字符串和模式串，查找匹配位置。","difficulty":"中等","problemType":"自动识别"}'
```

### Python 样例运行

```bash
curl -X POST http://127.0.0.1:5001/api/assistant/test-python \
  -H "Content-Type: application/json" \
  -d '{"code":"print(input()[::-1])","stdin":"abc\n","timeout":2}'
```

## 测试

```bash
python smoke_test.py
```

`smoke_test.py` 会覆盖全部 15 个算法接口、AI 助手接口，并验证典型自定义输入的返回结果。
