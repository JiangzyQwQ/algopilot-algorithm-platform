from __future__ import annotations

import heapq
import random
from dataclasses import dataclass
from typing import Dict, List, Set, Tuple

from flask import Flask, jsonify, render_template, request

from services.llm_assistant import (
    classify_problem,
    compare_solution,
    model_status,
    review_code,
    solve_problem,
    test_python_code,
)


app = Flask(__name__)

Point = Tuple[int, int]


def clamp(value: int, low: int, high: int) -> int:
    return max(low, min(high, value))


def parse_point(value, default: Point, size: int) -> Point:
    if not isinstance(value, list | tuple) or len(value) != 2:
        return default
    try:
        row = clamp(int(value[0]), 0, size - 1)
        col = clamp(int(value[1]), 0, size - 1)
        return row, col
    except (TypeError, ValueError):
        return default


def parse_int_list(value, expected: int) -> List[int] | None:
    if not isinstance(value, list | tuple) or len(value) < expected:
        return None
    try:
        return [int(value[i]) for i in range(expected)]
    except (TypeError, ValueError):
        return None


def parse_array_payload(value, limit: int = 40, low: int = 1, high: int = 99) -> List[int]:
    arr: List[int] = []
    if isinstance(value, list):
        for item in value[:limit]:
            try:
                arr.append(clamp(int(item), low, high))
            except (TypeError, ValueError):
                continue
    return arr


@app.route("/")
def index():
    return render_template("index.html")


@app.get("/api/health")
def health():
    return jsonify({"status": "ok", "service": "algorithm-visual-platform", "assistant": model_status()})


@app.get("/api/assistant/status")
def assistant_status():
    return jsonify(model_status())


@app.post("/api/assistant/solve")
def assistant_solve():
    data = request.get_json(force=True)
    return jsonify(
        solve_problem(
            str(data.get("problem", "")),
            str(data.get("difficulty", "中等")),
            str(data.get("problemType", "自动识别")),
        )
    )


@app.post("/api/assistant/classify")
def assistant_classify():
    data = request.get_json(force=True)
    return jsonify(classify_problem(str(data.get("problem", "")), str(data.get("problemType", "自动识别"))))


@app.post("/api/assistant/compare")
def assistant_compare():
    data = request.get_json(force=True)
    return jsonify(
        compare_solution(
            str(data.get("problem", "")),
            str(data.get("difficulty", "中等")),
            str(data.get("problemType", "自动识别")),
        )
    )


@app.post("/api/assistant/review")
def assistant_review():
    data = request.get_json(force=True)
    return jsonify(review_code(str(data.get("code", "")), str(data.get("language", "Python"))))


@app.post("/api/assistant/test-python")
def assistant_test_python():
    data = request.get_json(force=True)
    return jsonify(
        test_python_code(
            str(data.get("code", "")),
            str(data.get("stdin", "")),
            float(data.get("timeout", 2.0)),
        )
    )


def manhattan(a: Point, b: Point) -> int:
    return abs(a[0] - b[0]) + abs(a[1] - b[1])


def reconstruct_path(parent: Dict[Point, Point], current: Point) -> List[List[int]]:
    path = [current]
    while current in parent:
        current = parent[current]
        path.append(current)
    path.reverse()
    return [[r, c] for r, c in path]


@app.post("/api/astar")
def astar():
    data = request.get_json(force=True)
    size = clamp(int(data.get("size", 14)), 4, 32)
    obstacle_ratio = float(data.get("obstacleRatio", 0.22))
    seed = int(data.get("seed", 7))
    start = parse_point(data.get("start"), (0, 0), size)
    goal = parse_point(data.get("goal"), (size - 1, size - 1), size)
    walls: Set[Point] = set()
    custom_walls = data.get("walls")

    if isinstance(custom_walls, list):
        for wall in custom_walls:
            point = parse_point(wall, (-1, -1), size)
            if point not in (start, goal) and point[0] >= 0:
                walls.add(point)
    else:
        random.seed(seed)
        for r in range(size):
            for c in range(size):
                if (r, c) not in (start, goal) and random.random() < obstacle_ratio:
                    walls.add((r, c))

    open_heap: List[Tuple[int, int, Point]] = [(manhattan(start, goal), 0, start)]
    open_set: Set[Point] = {start}
    closed: Set[Point] = set()
    parent: Dict[Point, Point] = {}
    g_score: Dict[Point, int] = {start: 0}
    steps = []
    order = 0

    while open_heap and len(steps) < size * size * 4:
        _, _, current = heapq.heappop(open_heap)
        if current not in open_set:
            continue
        open_set.remove(current)
        closed.add(current)

        steps.append(
            {
                "type": "visit",
                "current": list(current),
                "openSet": [list(p) for p in sorted(open_set)],
                "closedSet": [list(p) for p in sorted(closed)],
                "walls": [list(p) for p in sorted(walls)],
                "path": reconstruct_path(parent, current),
                "message": f"访问节点 {current}，f=g+h={g_score[current]}+{manhattan(current, goal)}",
            }
        )

        if current == goal:
            steps[-1]["type"] = "done"
            steps[-1]["message"] = "找到从起点到终点的最短可行路径"
            break

        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nxt = (current[0] + dr, current[1] + dc)
            if not (0 <= nxt[0] < size and 0 <= nxt[1] < size):
                continue
            if nxt in walls or nxt in closed:
                continue
            tentative_g = g_score[current] + 1
            if tentative_g < g_score.get(nxt, 10**9):
                parent[nxt] = current
                g_score[nxt] = tentative_g
                order += 1
                heapq.heappush(open_heap, (tentative_g + manhattan(nxt, goal), order, nxt))
                open_set.add(nxt)

    if not steps or steps[-1]["type"] != "done":
        steps.append(
            {
                "type": "failed",
                "current": None,
                "openSet": [list(p) for p in sorted(open_set)],
                "closedSet": [list(p) for p in sorted(closed)],
                "walls": [list(p) for p in sorted(walls)],
                "path": [],
                "message": "搜索结束，但当前地图没有可达路径",
            }
        )

    return jsonify({"size": size, "start": list(start), "goal": list(goal), "walls": [list(p) for p in sorted(walls)], "steps": steps})


@app.post("/api/knapsack")
def knapsack():
    data = request.get_json(force=True)
    capacity = clamp(int(data.get("capacity", 12)), 1, 60)
    count = clamp(int(data.get("count", 6)), 1, 20)
    seed = int(data.get("seed", 3))
    custom_items = data.get("items")

    items = []
    if isinstance(custom_items, list):
        for idx, item in enumerate(custom_items[:20], start=1):
            try:
                weight = clamp(int(item.get("weight")), 1, capacity)
                value = clamp(int(item.get("value")), 0, 999)
            except (AttributeError, TypeError, ValueError):
                continue
            items.append({"name": str(item.get("name") or f"物品{idx}"), "weight": weight, "value": value})

    if not items:
        random.seed(seed)
        items = [
            {"name": f"物品{i + 1}", "weight": random.randint(1, max(2, capacity // 2)), "value": random.randint(3, 18)}
            for i in range(count)
        ]
    count = len(items)
    dp = [[0] * (capacity + 1) for _ in range(count + 1)]
    steps = []

    for i, item in enumerate(items, start=1):
        for w in range(capacity + 1):
            without_item = dp[i - 1][w]
            with_item = -1
            decision = "不放入"
            if item["weight"] <= w:
                with_item = dp[i - 1][w - item["weight"]] + item["value"]
            dp[i][w] = max(without_item, with_item)
            if with_item > without_item:
                decision = "放入"
            steps.append(
                {
                    "i": i,
                    "capacity": w,
                    "item": item,
                    "table": [row[:] for row in dp],
                    "message": f"考虑{item['name']}，容量 {w}：{decision}，当前最优价值 {dp[i][w]}",
                }
            )

    return jsonify({"capacity": capacity, "items": items, "steps": steps, "bestValue": dp[count][capacity]})


@dataclass
class DSU:
    parent: List[int]
    rank: List[int]

    def find(self, x: int, trace: List[str]) -> int:
        if self.parent[x] != x:
            trace.append(f"find({x}) 经过父节点 {self.parent[x]}，执行路径压缩")
            self.parent[x] = self.find(self.parent[x], trace)
        return self.parent[x]

    def union(self, a: int, b: int) -> Tuple[bool, List[str]]:
        trace: List[str] = []
        ra, rb = self.find(a, trace), self.find(b, trace)
        if ra == rb:
            trace.append(f"{a} 和 {b} 已经属于同一集合")
            return False, trace
        if self.rank[ra] < self.rank[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        if self.rank[ra] == self.rank[rb]:
            self.rank[ra] += 1
        trace.append(f"合并根节点 {ra} 和 {rb}")
        return True, trace


@app.post("/api/union-find")
def union_find():
    data = request.get_json(force=True)
    n = clamp(int(data.get("nodes", 8)), 2, 40)
    seed = int(data.get("seed", 11))
    pairs = []
    custom_pairs = data.get("pairs")

    if isinstance(custom_pairs, list):
        for pair in custom_pairs[:80]:
            if not isinstance(pair, list | tuple) or len(pair) != 2:
                continue
            try:
                a, b = int(pair[0]), int(pair[1])
            except (TypeError, ValueError):
                continue
            if 0 <= a < n and 0 <= b < n and a != b and (a, b) not in pairs and (b, a) not in pairs:
                pairs.append((a, b))

    if not pairs:
        random.seed(seed)
        while len(pairs) < max(6, n + 2):
            a, b = random.sample(range(n), 2)
            if (a, b) not in pairs and (b, a) not in pairs:
                pairs.append((a, b))

    dsu = DSU(parent=list(range(n)), rank=[0] * n)
    edges: List[Tuple[int, int]] = []
    steps = [
        {
            "pair": None,
            "parent": dsu.parent[:],
            "rank": dsu.rank[:],
            "edges": [],
            "message": "初始化：每个节点都是一个独立集合",
        }
    ]
    for a, b in pairs:
        merged, trace = dsu.union(a, b)
        if merged:
            edges.append((a, b))
        steps.append(
            {
                "pair": [a, b],
                "parent": dsu.parent[:],
                "rank": dsu.rank[:],
                "edges": [list(e) for e in edges],
                "message": "；".join(trace),
            }
        )

    return jsonify({"nodes": n, "pairs": [list(p) for p in pairs], "steps": steps})


@app.post("/api/dijkstra")
def dijkstra():
    data = request.get_json(force=True)
    n = clamp(int(data.get("nodes", 7)), 2, 16)
    source = clamp(int(data.get("source", 0)), 0, n - 1)
    target = clamp(int(data.get("target", n - 1)), 0, n - 1)
    seed = int(data.get("seed", 17))
    custom_edges = data.get("edges")
    edges: List[Tuple[int, int, int]] = []

    if isinstance(custom_edges, list):
        for item in custom_edges[:60]:
            parsed = parse_int_list(item, 3)
            if not parsed:
                continue
            a, b, w = parsed
            if 0 <= a < n and 0 <= b < n and a != b:
                edges.append((a, b, clamp(w, 1, 99)))

    if not edges:
        random.seed(seed)
        for i in range(n - 1):
            edges.append((i, i + 1, random.randint(1, 9)))
        extra = max(n, 8)
        while len(edges) < extra:
            a, b = random.sample(range(n), 2)
            if a > b:
                a, b = b, a
            if not any({a, b} == {x, y} for x, y, _ in edges):
                edges.append((a, b, random.randint(1, 12)))

    graph = [[] for _ in range(n)]
    for a, b, w in edges:
        graph[a].append((b, w))
        graph[b].append((a, w))

    inf = 10**9
    dist = [inf] * n
    parent = [-1] * n
    visited: Set[int] = set()
    dist[source] = 0
    heap = [(0, source)]
    steps = [
        {
            "current": None,
            "dist": dist[:],
            "visited": [],
            "frontier": [source],
            "edge": None,
            "path": [],
            "message": f"初始化源点 {source}，其余节点距离设为无穷大",
        }
    ]

    while heap:
        d, u = heapq.heappop(heap)
        if u in visited:
            continue
        visited.add(u)
        steps.append(
            {
                "current": u,
                "dist": dist[:],
                "visited": sorted(visited),
                "frontier": sorted({node for _, node in heap if node not in visited}),
                "edge": None,
                "path": reconstruct_node_path(parent, source, u),
                "message": f"取出当前未确定节点 {u}，最短距离为 {d}",
            }
        )
        if u == target:
            break
        for v, w in graph[u]:
            if v in visited:
                continue
            old = dist[v]
            if d + w < dist[v]:
                dist[v] = d + w
                parent[v] = u
                heapq.heappush(heap, (dist[v], v))
            steps.append(
                {
                    "current": u,
                    "dist": dist[:],
                    "visited": sorted(visited),
                    "frontier": sorted({node for _, node in heap if node not in visited}),
                    "edge": [u, v],
                    "path": reconstruct_node_path(parent, source, v),
                    "message": f"松弛边 {u}->{v}，权重 {w}：{old if old < inf else 'INF'} -> {dist[v] if dist[v] < inf else 'INF'}",
                }
            )

    final_path = reconstruct_node_path(parent, source, target)
    return jsonify(
        {
            "nodes": n,
            "source": source,
            "target": target,
            "edges": [list(e) for e in edges],
            "steps": steps,
            "distance": None if dist[target] >= inf else dist[target],
            "path": final_path,
        }
    )


def reconstruct_node_path(parent: List[int], source: int, current: int) -> List[int]:
    if current < 0:
        return []
    path = []
    while current != -1:
        path.append(current)
        if current == source:
            return path[::-1]
        current = parent[current]
    return []


@app.post("/api/toposort")
def toposort():
    data = request.get_json(force=True)
    n = clamp(int(data.get("nodes", 8)), 2, 18)
    seed = int(data.get("seed", 23))
    custom_edges = data.get("edges")
    edges: List[Tuple[int, int]] = []

    if isinstance(custom_edges, list):
        for item in custom_edges[:80]:
            parsed = parse_int_list(item, 2)
            if not parsed:
                continue
            a, b = parsed
            if 0 <= a < n and 0 <= b < n and a != b:
                edges.append((a, b))

    if not edges:
        random.seed(seed)
        for i in range(n - 1):
            if random.random() < 0.72:
                edges.append((i, i + 1))
        while len(edges) < max(n, 9):
            a, b = sorted(random.sample(range(n), 2))
            if a != b and (a, b) not in edges:
                edges.append((a, b))

    indeg = [0] * n
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        indeg[b] += 1

    queue = [i for i, deg in enumerate(indeg) if deg == 0]
    order = []
    steps = [
        {
            "current": None,
            "queue": queue[:],
            "order": [],
            "indegree": indeg[:],
            "edge": None,
            "message": "初始化入度数组，将所有入度为 0 的节点加入队列",
        }
    ]
    head = 0
    while head < len(queue):
        u = queue[head]
        head += 1
        order.append(u)
        steps.append(
            {
                "current": u,
                "queue": queue[head:],
                "order": order[:],
                "indegree": indeg[:],
                "edge": None,
                "message": f"弹出节点 {u}，加入拓扑序列",
            }
        )
        for v in graph[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                queue.append(v)
            steps.append(
                {
                    "current": u,
                    "queue": queue[head:],
                    "order": order[:],
                    "indegree": indeg[:],
                    "edge": [u, v],
                    "message": f"删除边 {u}->{v}，节点 {v} 入度变为 {indeg[v]}",
                }
            )

    if len(order) < n:
        steps.append(
            {
                "current": None,
                "queue": [],
                "order": order[:],
                "indegree": indeg[:],
                "edge": None,
                "message": "图中存在环，无法得到完整拓扑序列",
            }
        )

    return jsonify({"nodes": n, "edges": [list(e) for e in edges], "steps": steps, "order": order})


@app.post("/api/kmp")
def kmp():
    data = request.get_json(force=True)
    text = str(data.get("text") or "ababcabcabababd")[:80]
    pattern = str(data.get("pattern") or "ababd")[:30]
    if not pattern:
        pattern = "a"
    pi = [0] * len(pattern)
    steps = []

    j = 0
    for i in range(1, len(pattern)):
        while j > 0 and pattern[i] != pattern[j]:
            steps.append({"phase": "prefix", "i": i, "j": j, "pi": pi[:], "matches": [], "message": f"前缀函数回退：j 从 {j} 到 {pi[j - 1]}"})
            j = pi[j - 1]
        if pattern[i] == pattern[j]:
            j += 1
        pi[i] = j
        steps.append({"phase": "prefix", "i": i, "j": j, "pi": pi[:], "matches": [], "message": f"计算 pi[{i}] = {j}"})

    matches = []
    j = 0
    for i, ch in enumerate(text):
        while j > 0 and ch != pattern[j]:
            steps.append({"phase": "match", "i": i, "j": j, "pi": pi[:], "matches": matches[:], "message": f"失配，j 从 {j} 回退到 {pi[j - 1]}"})
            j = pi[j - 1]
        if ch == pattern[j]:
            j += 1
        steps.append({"phase": "match", "i": i, "j": j, "pi": pi[:], "matches": matches[:], "message": f"比较 text[{i}] 与 pattern[{max(0, j - 1)}]，当前匹配长度 {j}"})
        if j == len(pattern):
            start = i - len(pattern) + 1
            matches.append(start)
            steps.append({"phase": "match", "i": i, "j": j, "pi": pi[:], "matches": matches[:], "message": f"找到一次匹配，起始位置 {start}"})
            j = pi[j - 1]

    return jsonify({"text": text, "pattern": pattern, "pi": pi, "matches": matches, "steps": steps})


@app.post("/api/quicksort")
def quicksort():
    data = request.get_json(force=True)
    seed = int(data.get("seed", 31))
    custom_array = data.get("array")
    arr: List[int] = []
    if isinstance(custom_array, list):
        for value in custom_array[:32]:
            try:
                arr.append(clamp(int(value), 1, 99))
            except (TypeError, ValueError):
                continue
    if not arr:
        count = clamp(int(data.get("count", 12)), 4, 28)
        random.seed(seed)
        arr = random.sample(range(5, 95), count)

    steps = [{"array": arr[:], "lo": None, "hi": None, "i": None, "j": None, "pivot": None, "sorted": [], "message": "初始化待排序数组"}]

    def sort(lo: int, hi: int):
        if lo >= hi:
            if lo == hi:
                steps.append({"array": arr[:], "lo": lo, "hi": hi, "i": lo, "j": lo, "pivot": arr[lo], "sorted": [lo], "message": f"区间 [{lo},{hi}] 已有序"})
            return
        pivot = arr[hi]
        i = lo
        steps.append({"array": arr[:], "lo": lo, "hi": hi, "i": i, "j": lo, "pivot": pivot, "sorted": [], "message": f"选择 arr[{hi}]={pivot} 作为基准"})
        for j in range(lo, hi):
            steps.append({"array": arr[:], "lo": lo, "hi": hi, "i": i, "j": j, "pivot": pivot, "sorted": [], "message": f"比较 arr[{j}]={arr[j]} 与基准 {pivot}"})
            if arr[j] <= pivot:
                arr[i], arr[j] = arr[j], arr[i]
                steps.append({"array": arr[:], "lo": lo, "hi": hi, "i": i, "j": j, "pivot": pivot, "sorted": [], "message": f"交换 arr[{i}] 与 arr[{j}]，小元素放到左侧"})
                i += 1
        arr[i], arr[hi] = arr[hi], arr[i]
        steps.append({"array": arr[:], "lo": lo, "hi": hi, "i": i, "j": hi, "pivot": pivot, "sorted": [i], "message": f"基准归位到位置 {i}"})
        sort(lo, i - 1)
        sort(i + 1, hi)

    sort(0, len(arr) - 1)
    steps.append({"array": arr[:], "lo": 0, "hi": len(arr) - 1, "i": None, "j": None, "pivot": None, "sorted": list(range(len(arr))), "message": "排序完成"})
    return jsonify({"array": arr, "steps": steps})


def read_graph_payload(data, default_nodes: int, seed: int, directed: bool = False) -> Tuple[int, List[Tuple[int, int]]]:
    n = clamp(int(data.get("nodes", default_nodes)), 2, 20)
    custom_edges = data.get("edges")
    edges: List[Tuple[int, int]] = []
    if isinstance(custom_edges, list):
        for item in custom_edges[:80]:
            parsed = parse_int_list(item, 2)
            if not parsed:
                continue
            a, b = parsed
            if 0 <= a < n and 0 <= b < n and a != b:
                pair = (a, b)
                reverse = (b, a)
                if pair not in edges and (directed or reverse not in edges):
                    edges.append(pair)

    if not edges:
        random.seed(seed)
        for i in range(n - 1):
            edges.append((i, i + 1))
        while len(edges) < max(n + 2, 8):
            a, b = random.sample(range(n), 2)
            if not directed and a > b:
                a, b = b, a
            if (a, b) not in edges and (directed or (b, a) not in edges):
                edges.append((a, b))
    return n, edges


@app.post("/api/bfs")
def bfs():
    data = request.get_json(force=True)
    seed = int(data.get("seed", 41))
    n, edges = read_graph_payload(data, 8, seed)
    start = clamp(int(data.get("start", 0)), 0, n - 1)
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)
    for adj in graph:
        adj.sort()

    visited = {start}
    queue = [start]
    order = []
    steps = [{"current": None, "queue": queue[:], "visited": sorted(visited), "edge": None, "order": [], "message": f"从起点 {start} 初始化 BFS 队列"}]
    head = 0
    while head < len(queue):
        u = queue[head]
        head += 1
        order.append(u)
        steps.append({"current": u, "queue": queue[head:], "visited": sorted(visited), "edge": None, "order": order[:], "message": f"出队节点 {u}，访问其所有未访问邻居"})
        for v in graph[u]:
            if v in visited:
                steps.append({"current": u, "queue": queue[head:], "visited": sorted(visited), "edge": [u, v], "order": order[:], "message": f"检查边 {u}-{v}，节点 {v} 已访问，跳过"})
                continue
            visited.add(v)
            queue.append(v)
            steps.append({"current": u, "queue": queue[head:], "visited": sorted(visited), "edge": [u, v], "order": order[:], "message": f"发现节点 {v}，加入队列并记录层次扩展"})

    return jsonify({"nodes": n, "edges": [list(e) for e in edges], "start": start, "steps": steps, "order": order})


@app.post("/api/dfs")
def dfs():
    data = request.get_json(force=True)
    seed = int(data.get("seed", 43))
    n, edges = read_graph_payload(data, 8, seed)
    start = clamp(int(data.get("start", 0)), 0, n - 1)
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)
    for adj in graph:
        adj.sort(reverse=True)

    visited: Set[int] = set()
    order: List[int] = []
    stack = [start]
    steps = [{"current": None, "stack": stack[:], "visited": [], "edge": None, "order": [], "message": f"从起点 {start} 入栈，准备深度优先搜索"}]
    while stack:
        u = stack.pop()
        if u in visited:
            steps.append({"current": u, "stack": stack[:], "visited": sorted(visited), "edge": None, "order": order[:], "message": f"节点 {u} 已访问，弹出后跳过"})
            continue
        visited.add(u)
        order.append(u)
        steps.append({"current": u, "stack": stack[:], "visited": sorted(visited), "edge": None, "order": order[:], "message": f"访问节点 {u}，继续沿未访问邻居深入"})
        for v in graph[u]:
            if v not in visited:
                stack.append(v)
                steps.append({"current": u, "stack": stack[:], "visited": sorted(visited), "edge": [u, v], "order": order[:], "message": f"将邻居 {v} 入栈，形成 DFS 搜索分支"})

    return jsonify({"nodes": n, "edges": [list(e) for e in edges], "start": start, "steps": steps, "order": order})


@app.post("/api/binary-search")
def binary_search():
    data = request.get_json(force=True)
    seed = int(data.get("seed", 47))
    arr = sorted(parse_array_payload(data.get("array"), 40, -99, 999))
    if not arr:
        count = clamp(int(data.get("count", 14)), 5, 36)
        random.seed(seed)
        arr = sorted(random.sample(range(2, 160), count))
    target = int(data.get("target", arr[len(arr) // 2]))
    lo, hi = 0, len(arr) - 1
    steps = [{"array": arr, "target": target, "lo": lo, "hi": hi, "mid": None, "found": None, "message": f"在有序数组中查找目标值 {target}"}]
    found = None
    while lo <= hi:
        mid = (lo + hi) // 2
        message = f"检查 mid={mid}，arr[mid]={arr[mid]}"
        steps.append({"array": arr, "target": target, "lo": lo, "hi": hi, "mid": mid, "found": found, "message": message})
        if arr[mid] == target:
            found = mid
            steps.append({"array": arr, "target": target, "lo": lo, "hi": hi, "mid": mid, "found": found, "message": f"命中目标：arr[{mid}]={target}"})
            break
        if arr[mid] < target:
            lo = mid + 1
            steps.append({"array": arr, "target": target, "lo": lo, "hi": hi, "mid": mid, "found": found, "message": "目标更大，丢弃左半区间"})
        else:
            hi = mid - 1
            steps.append({"array": arr, "target": target, "lo": lo, "hi": hi, "mid": mid, "found": found, "message": "目标更小，丢弃右半区间"})
    if found is None:
        steps.append({"array": arr, "target": target, "lo": lo, "hi": hi, "mid": None, "found": None, "message": "查找结束，目标值不存在"})
    return jsonify({"array": arr, "target": target, "found": found, "steps": steps})


@app.post("/api/merge-sort")
def merge_sort():
    data = request.get_json(force=True)
    seed = int(data.get("seed", 53))
    arr = parse_array_payload(data.get("array"), 36, 1, 99)
    if not arr:
        count = clamp(int(data.get("count", 12)), 4, 28)
        random.seed(seed)
        arr = random.sample(range(5, 98), count)
    working = arr[:]
    steps = [{"array": working[:], "lo": None, "hi": None, "mid": None, "i": None, "j": None, "write": None, "range": [], "message": "初始化待排序数组"}]

    def sort(lo: int, hi: int):
        if lo >= hi:
            return
        mid = (lo + hi) // 2
        steps.append({"array": working[:], "lo": lo, "hi": hi, "mid": mid, "i": None, "j": None, "write": None, "range": list(range(lo, hi + 1)), "message": f"拆分区间 [{lo},{hi}] 为 [{lo},{mid}] 和 [{mid + 1},{hi}]"})
        sort(lo, mid)
        sort(mid + 1, hi)
        left = working[lo : mid + 1]
        right = working[mid + 1 : hi + 1]
        i = j = 0
        k = lo
        while i < len(left) and j < len(right):
            steps.append({"array": working[:], "lo": lo, "hi": hi, "mid": mid, "i": lo + i, "j": mid + 1 + j, "write": k, "range": list(range(lo, hi + 1)), "message": f"比较左侧 {left[i]} 与右侧 {right[j]}"})
            if left[i] <= right[j]:
                working[k] = left[i]
                i += 1
            else:
                working[k] = right[j]
                j += 1
            steps.append({"array": working[:], "lo": lo, "hi": hi, "mid": mid, "i": None, "j": None, "write": k, "range": list(range(lo, hi + 1)), "message": f"写入位置 {k}，合并区间继续推进"})
            k += 1
        while i < len(left):
            working[k] = left[i]
            steps.append({"array": working[:], "lo": lo, "hi": hi, "mid": mid, "i": lo + i, "j": None, "write": k, "range": list(range(lo, hi + 1)), "message": f"复制左侧剩余元素 {left[i]} 到位置 {k}"})
            i += 1
            k += 1
        while j < len(right):
            working[k] = right[j]
            steps.append({"array": working[:], "lo": lo, "hi": hi, "mid": mid, "i": None, "j": mid + 1 + j, "write": k, "range": list(range(lo, hi + 1)), "message": f"复制右侧剩余元素 {right[j]} 到位置 {k}"})
            j += 1
            k += 1

    sort(0, len(working) - 1)
    steps.append({"array": working[:], "lo": 0, "hi": len(working) - 1, "mid": None, "i": None, "j": None, "write": None, "range": list(range(len(working))), "message": "归并排序完成"})
    return jsonify({"array": working, "steps": steps})


@app.post("/api/trie")
def trie():
    data = request.get_json(force=True)
    raw_words = data.get("words")
    if isinstance(raw_words, list):
        words = [str(word).strip().lower()[:18] for word in raw_words if str(word).strip()][:20]
    else:
        words = ["algo", "all", "also", "tree", "trie", "trial"]
    words = [word for word in words if word.isalpha()] or ["algo", "all", "also", "tree", "trie", "trial"]
    query = str(data.get("query") or words[min(2, len(words) - 1)]).strip().lower()[:18]
    nodes = [{"id": 0, "char": "root", "parent": None, "terminal": False, "depth": 0}]
    children: Dict[int, Dict[str, int]] = {0: {}}
    edges: List[Tuple[int, int, str]] = []
    steps = [{"nodes": [node.copy() for node in nodes], "edges": [], "current": 0, "activeEdge": None, "path": [0], "phase": "build", "message": "初始化 Trie 根节点"}]

    for word in words:
        current = 0
        path = [0]
        for ch in word:
            if ch not in children[current]:
                node_id = len(nodes)
                children[current][ch] = node_id
                children[node_id] = {}
                nodes.append({"id": node_id, "char": ch, "parent": current, "terminal": False, "depth": nodes[current]["depth"] + 1})
                edges.append((current, node_id, ch))
                steps.append({"nodes": [node.copy() for node in nodes], "edges": [list(e) for e in edges], "current": node_id, "activeEdge": [current, node_id], "path": path + [node_id], "phase": "build", "message": f"插入单词 {word}：创建字符节点 '{ch}'"})
            current = children[current][ch]
            path.append(current)
        nodes[current]["terminal"] = True
        steps.append({"nodes": [node.copy() for node in nodes], "edges": [list(e) for e in edges], "current": current, "activeEdge": None, "path": path[:], "phase": "build", "message": f"单词 {word} 插入完成，标记终止节点"})

    current = 0
    path = [0]
    found = True
    for ch in query:
        if ch not in children[current]:
            found = False
            steps.append({"nodes": [node.copy() for node in nodes], "edges": [list(e) for e in edges], "current": current, "activeEdge": None, "path": path[:], "phase": "query", "message": f"查询 {query}：字符 '{ch}' 不存在，匹配失败"})
            break
        nxt = children[current][ch]
        path.append(nxt)
        steps.append({"nodes": [node.copy() for node in nodes], "edges": [list(e) for e in edges], "current": nxt, "activeEdge": [current, nxt], "path": path[:], "phase": "query", "message": f"查询 {query}：沿字符 '{ch}' 转移到节点 {nxt}"})
        current = nxt
    if found:
        found = bool(nodes[current]["terminal"])
        steps.append({"nodes": [node.copy() for node in nodes], "edges": [list(e) for e in edges], "current": current, "activeEdge": None, "path": path[:], "phase": "query", "message": f"查询结束：{'找到完整单词' if found else '只是前缀，不是完整单词'}"})

    return jsonify({"words": words, "query": query, "found": found, "nodes": nodes, "edges": [list(e) for e in edges], "steps": steps})


@app.post("/api/fenwick")
def fenwick():
    data = request.get_json(force=True)
    seed = int(data.get("seed", 59))
    arr = parse_array_payload(data.get("array"), 24, 1, 50)
    if not arr:
        count = clamp(int(data.get("count", 10)), 4, 20)
        random.seed(seed)
        arr = [random.randint(1, 20) for _ in range(count)]
    n = len(arr)
    prefix = clamp(int(data.get("prefix", min(n, 6))), 1, n)
    tree = [0] * (n + 1)
    steps = [{"array": arr, "tree": tree[:], "index": None, "active": [], "phase": "build", "sum": 0, "message": "初始化树状数组 tree，下标从 1 开始"}]
    for i, value in enumerate(arr, start=1):
        j = i
        while j <= n:
            tree[j] += value
            steps.append({"array": arr, "tree": tree[:], "index": j, "active": [j], "phase": "build", "sum": 0, "message": f"add({i},{value})：tree[{j}] += {value}，随后 j += lowbit(j)"})
            j += j & -j
    total = 0
    j = prefix
    while j > 0:
        total += tree[j]
        steps.append({"array": arr, "tree": tree[:], "index": j, "active": [j], "phase": "query", "sum": total, "message": f"query({prefix})：累加 tree[{j}]={tree[j]}，当前前缀和 {total}"})
        j -= j & -j
    steps.append({"array": arr, "tree": tree[:], "index": None, "active": [], "phase": "query", "sum": total, "message": f"前 {prefix} 项前缀和查询完成，结果为 {total}"})
    return jsonify({"array": arr, "tree": tree, "prefix": prefix, "steps": steps})


@app.post("/api/kruskal")
def kruskal():
    data = request.get_json(force=True)
    seed = int(data.get("seed", 61))
    n = clamp(int(data.get("nodes", 7)), 2, 16)
    custom_edges = data.get("edges")
    edges: List[Tuple[int, int, int]] = []
    if isinstance(custom_edges, list):
        for item in custom_edges[:80]:
            parsed = parse_int_list(item, 3)
            if not parsed:
                continue
            a, b, w = parsed
            if 0 <= a < n and 0 <= b < n and a != b:
                edges.append((a, b, clamp(w, 1, 99)))
    if not edges:
        random.seed(seed)
        for i in range(n - 1):
            edges.append((i, i + 1, random.randint(1, 12)))
        while len(edges) < max(n + 3, 10):
            a, b = random.sample(range(n), 2)
            if not any({a, b} == {x, y} for x, y, _ in edges):
                edges.append((a, b, random.randint(1, 18)))

    sorted_edges = sorted(edges, key=lambda item: item[2])
    dsu = DSU(parent=list(range(n)), rank=[0] * n)
    chosen: List[Tuple[int, int, int]] = []
    rejected: List[Tuple[int, int, int]] = []
    steps = [{"currentEdge": None, "chosen": [], "rejected": [], "parent": dsu.parent[:], "weight": 0, "message": "按权重从小到大排序所有边，准备 Kruskal 扫描"}]
    total = 0
    for a, b, w in sorted_edges:
        trace: List[str] = []
        ra, rb = dsu.find(a, trace), dsu.find(b, trace)
        if ra != rb:
            dsu.union(a, b)
            chosen.append((a, b, w))
            total += w
            message = f"选择边 {a}-{b}，权重 {w}，连接两个不同连通块"
        else:
            rejected.append((a, b, w))
            message = f"跳过边 {a}-{b}，加入它会形成环"
        steps.append({"currentEdge": [a, b], "chosen": [list(e) for e in chosen], "rejected": [list(e) for e in rejected], "parent": dsu.parent[:], "weight": total, "message": message})
        if len(chosen) == n - 1:
            break
    steps.append({"currentEdge": None, "chosen": [list(e) for e in chosen], "rejected": [list(e) for e in rejected], "parent": dsu.parent[:], "weight": total, "message": f"最小生成树构造完成，总权重 {total}"})
    return jsonify({"nodes": n, "edges": [list(e) for e in sorted_edges], "steps": steps, "weight": total})


@app.post("/api/sieve")
def sieve():
    data = request.get_json(force=True)
    n = clamp(int(data.get("n", 60)), 10, 200)
    status = [0] * (n + 1)
    if n >= 0:
        status[0] = -1
    if n >= 1:
        status[1] = -1
    primes: List[int] = []
    steps = [{"n": n, "status": status[:], "current": None, "marked": [], "primes": [], "message": "初始化 0 和 1 为非素数，其余数字待判断"}]
    for p in range(2, n + 1):
        if status[p] == -1:
            continue
        status[p] = 1
        primes.append(p)
        steps.append({"n": n, "status": status[:], "current": p, "marked": [], "primes": primes[:], "message": f"发现素数 {p}，开始标记它的倍数"})
        if p * p > n:
            continue
        marked = []
        for multiple in range(p * p, n + 1, p):
            if status[multiple] != -1:
                status[multiple] = -1
                marked.append(multiple)
        steps.append({"n": n, "status": status[:], "current": p, "marked": marked, "primes": primes[:], "message": f"标记 {p} 的倍数：{', '.join(map(str, marked[:10]))}{' ...' if len(marked) > 10 else ''}"})
    steps.append({"n": n, "status": status[:], "current": None, "marked": [], "primes": primes[:], "message": f"筛选完成，共得到 {len(primes)} 个素数"})
    return jsonify({"n": n, "primes": primes, "steps": steps})


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5001, debug=False, use_reloader=False)
