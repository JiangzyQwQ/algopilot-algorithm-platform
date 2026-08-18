const ALGO_META = {
  astar: {
    name: "A* 寻路",
    badge: "Graph Search",
    title: "A* 寻路",
    desc: "观察 open set、closed set、当前节点和最短路径如何逐步形成。",
    visualBadge: "Grid Search",
    visualTitle: "启发式搜索轨迹",
    visualDesc: "红色节点表示当前访问点，蓝色节点表示 frontier，黄色轨迹表示从 parent 指针回溯得到的路径。",
    metrics: ["候选节点", "已访问", "路径长度"],
    legend: [
      ["起点/终点", "#16a34a"],
      ["障碍", "#1f2937"],
      ["待访问", "#93c5fd"],
      ["已访问", "#fda4af"],
      ["当前", "#e11d48"],
      ["路径", "#facc15"],
    ],
  },
  knapsack: {
    name: "0/1 背包",
    badge: "Dynamic Programming",
    title: "0/1 背包动态规划",
    desc: "逐格观察 DP 表如何根据“不选/选择当前物品”的状态转移更新。",
    visualBadge: "State Table",
    visualTitle: "动态规划状态表",
    visualDesc: "横轴表示背包容量，纵轴表示已考虑物品数量，高亮单元格是当前正在计算的状态。",
    metrics: ["物品序号", "当前容量", "当前最优"],
    legend: [
      ["当前状态", "#fef3c7"],
      ["表头", "#eaf0f7"],
      ["已计算", "#f8fafc"],
    ],
  },
  union: {
    name: "并查集",
    badge: "Disjoint Set Union",
    title: "并查集连通性",
    desc: "展示 union、find、按秩合并和路径压缩后的 parent 数组变化。",
    visualBadge: "Connectivity",
    visualTitle: "集合合并关系图",
    visualDesc: "实线表示已经合并的边，虚线表示当前 parent 指针，蓝色节点表示集合根节点。",
    metrics: ["操作边", "集合数", "根节点数"],
    legend: [
      ["集合根节点", "#2563eb"],
      ["普通节点", "#0f766e"],
      ["合并边", "#94a3b8"],
    ],
  },
  dijkstra: {
    name: "Dijkstra 最短路",
    badge: "Shortest Path",
    title: "Dijkstra 最短路",
    desc: "观察优先队列如何不断取出当前最短距离节点，并通过松弛操作更新答案。",
    visualBadge: "Weighted Graph",
    visualTitle: "带权图最短路",
    visualDesc: "蓝色为已确定最短距离的节点，黄色边表示当前松弛，绿色路径表示当前回溯路径。",
    metrics: ["队列节点", "已确定", "路径长度"],
    legend: [
      ["源点/终点", "#16a34a"],
      ["当前节点", "#e11d48"],
      ["已确定", "#93c5fd"],
      ["松弛边", "#f59e0b"],
      ["路径", "#facc15"],
    ],
  },
  topo: {
    name: "拓扑排序",
    badge: "DAG",
    title: "拓扑排序",
    desc: "使用 Kahn 算法反复取出入度为 0 的节点，构造 DAG 的线性序列。",
    visualBadge: "Topological Order",
    visualTitle: "有向无环图执行序",
    visualDesc: "队列中保存当前入度为 0 的节点，右侧状态会同步展示入度数组和拓扑序。",
    metrics: ["队列", "已输出", "剩余"],
    legend: [
      ["当前节点", "#e11d48"],
      ["队列节点", "#93c5fd"],
      ["已输出", "#16a34a"],
      ["当前边", "#f59e0b"],
    ],
  },
  kmp: {
    name: "KMP 字符串匹配",
    badge: "String Matching",
    title: "KMP 字符串匹配",
    desc: "可视化前缀函数 pi 的构造过程，以及主串匹配时的失配回退。",
    visualBadge: "Prefix Function",
    visualTitle: "前缀函数与匹配过程",
    visualDesc: "高亮位置表示当前比较字符，pi 数组展示模式串每个前缀的最长 border。",
    metrics: ["阶段", "指针 i", "匹配数"],
    legend: [
      ["当前文本", "#93c5fd"],
      ["当前模式", "#fda4af"],
      ["匹配位置", "#facc15"],
    ],
  },
  quick: {
    name: "快速排序",
    badge: "Divide & Conquer",
    title: "快速排序",
    desc: "观察分治区间、基准元素、双指针扫描和交换过程。",
    visualBadge: "Sorting",
    visualTitle: "数组分区过程",
    visualDesc: "柱形高度表示数值大小，红色为基准，黄色为当前比较位置。",
    metrics: ["区间左端", "区间右端", "基准"],
    legend: [
      ["当前区间", "#93c5fd"],
      ["基准", "#e11d48"],
      ["扫描位置", "#f59e0b"],
      ["已归位", "#16a34a"],
    ],
  },
  bfs: {
    name: "BFS 广度优先搜索",
    badge: "Graph Traversal",
    title: "BFS 广度优先搜索",
    desc: "观察队列如何按层扩展节点，适合讲解无权图最短步数。",
    visualBadge: "Queue Trace",
    visualTitle: "队列层次扩展",
    visualDesc: "黄色节点为队列，蓝色节点为已发现，红色节点为当前出队节点。",
    metrics: ["队列长度", "已发现", "访问序"],
    legend: [
      ["起点", "#16a34a"],
      ["当前", "#e11d48"],
      ["队列", "#fef3c7"],
      ["已发现", "#93c5fd"],
      ["检查边", "#f59e0b"],
    ],
  },
  dfs: {
    name: "DFS 深度优先搜索",
    badge: "Graph Traversal",
    title: "DFS 深度优先搜索",
    desc: "观察栈、访问顺序和沿分支深入的搜索轨迹。",
    visualBadge: "Stack Trace",
    visualTitle: "深度优先遍历",
    visualDesc: "黄色节点表示栈中候选，蓝色节点为已访问，红色节点为当前节点。",
    metrics: ["栈大小", "已访问", "访问序"],
    legend: [
      ["起点", "#16a34a"],
      ["当前", "#e11d48"],
      ["栈中", "#fef3c7"],
      ["已访问", "#93c5fd"],
      ["分支边", "#f59e0b"],
    ],
  },
  binary: {
    name: "二分查找",
    badge: "Algorithm Basics",
    title: "二分查找",
    desc: "展示 lo、hi、mid 如何不断收缩候选区间。",
    visualBadge: "Interval Shrink",
    visualTitle: "有序数组查找过程",
    visualDesc: "蓝色区间为当前候选范围，红色为 mid，绿色为命中位置。",
    metrics: ["左边界", "右边界", "mid"],
    legend: [
      ["候选区间", "#93c5fd"],
      ["mid", "#e11d48"],
      ["命中", "#16a34a"],
    ],
  },
  merge: {
    name: "归并排序",
    badge: "Divide & Conquer",
    title: "归并排序",
    desc: "展示区间拆分、双指针比较和合并写回。",
    visualBadge: "Merge Trace",
    visualTitle: "分治合并过程",
    visualDesc: "蓝色为当前合并区间，黄色为比较指针，红色为写入位置。",
    metrics: ["区间左端", "区间右端", "写入位"],
    legend: [
      ["当前区间", "#93c5fd"],
      ["比较指针", "#f59e0b"],
      ["写入位置", "#e11d48"],
    ],
  },
  trie: {
    name: "Trie 字典树",
    badge: "String Structure",
    title: "Trie 字典树",
    desc: "展示单词插入时的前缀共享，以及查询时的字符转移。",
    visualBadge: "Prefix Tree",
    visualTitle: "字符边与终止节点",
    visualDesc: "红色为当前节点，绿色为单词终止节点，黄色路径为当前插入或查询路径。",
    metrics: ["阶段", "节点数", "查询结果"],
    legend: [
      ["根/普通节点", "#0f766e"],
      ["终止节点", "#16a34a"],
      ["当前节点", "#e11d48"],
      ["当前路径", "#facc15"],
    ],
  },
  fenwick: {
    name: "树状数组",
    badge: "Data Structure",
    title: "树状数组 Fenwick Tree",
    desc: "展示 lowbit 跳转、单点更新和前缀和查询。",
    visualBadge: "BIT",
    visualTitle: "tree 数组维护过程",
    visualDesc: "上方是原数组，下方是树状数组；红色为当前被更新或查询的 tree 下标。",
    metrics: ["阶段", "当前下标", "累计和"],
    legend: [
      ["原数组", "#eaf0f7"],
      ["tree 下标", "#93c5fd"],
      ["当前", "#e11d48"],
    ],
  },
  kruskal: {
    name: "Kruskal 最小生成树",
    badge: "Minimum Spanning Tree",
    title: "Kruskal 最小生成树",
    desc: "展示边按权排序、并查集判环和 MST 逐步形成。",
    visualBadge: "MST",
    visualTitle: "按边扩展生成树",
    visualDesc: "黄色为当前判断边，绿色为已选择边，浅红为判环跳过边。",
    metrics: ["当前边", "已选边", "总权重"],
    legend: [
      ["当前边", "#f59e0b"],
      ["已选边", "#16a34a"],
      ["跳过边", "#fda4af"],
      ["普通边", "#94a3b8"],
    ],
  },
  sieve: {
    name: "埃氏筛",
    badge: "Number Theory",
    title: "埃拉托斯特尼筛法",
    desc: "展示发现素数、标记倍数、最终得到素数表的过程。",
    visualBadge: "Prime Sieve",
    visualTitle: "合数标记过程",
    visualDesc: "绿色为已确认素数，红色为本轮素数，灰色为合数，黄色为本轮新标记。",
    metrics: ["当前素数", "已得素数", "新标记"],
    legend: [
      ["素数", "#16a34a"],
      ["当前", "#e11d48"],
      ["新标记", "#facc15"],
      ["合数", "#cbd5e1"],
    ],
  },
};

const state = {
  algo: "astar",
  data: null,
  step: 0,
  timer: null,
  demoTimer: null,
  demoRoute: [],
  demoIndex: 0,
  codeLang: "cpp",
  catalogCategory: "全部",
  catalogStatus: "全部",
  acLang: "cpp",
};

const ALGO_GUIDE = {
  astar: {
    idea: "用 f(n)=g(n)+h(n) 给候选节点排序，优先扩展预计总代价最小的格子，在可采纳启发式下能找到最短路。",
    complexity: "时间 O(E log V)，空间 O(V)",
    scenes: ["网格寻路", "游戏 AI", "启发式搜索"],
    pseudo: ["将起点加入 open set", "取出 f 值最小的节点", "若到达终点则回溯路径", "枚举四邻域并跳过障碍", "更新 g 值、parent 与 open set"],
  },
  knapsack: {
    idea: "把“前 i 个物品、容量 w”的最优值作为状态，在选与不选之间取最大值。",
    complexity: "时间 O(nC)，空间 O(nC)",
    scenes: ["资源分配", "组合优化", "动态规划入门"],
    pseudo: ["初始化 dp 表", "枚举物品 i", "枚举容量 w", "计算不选当前物品", "若可放入则比较选当前物品", "写入 dp[i][w]"],
  },
  union: {
    idea: "用 parent 表示集合代表元，通过路径压缩和按秩合并维护连通关系。",
    complexity: "均摊近似 O(alpha(n))",
    scenes: ["连通性判断", "Kruskal", "动态合并集合"],
    pseudo: ["初始化 parent[i]=i", "对每条边执行 find", "若根相同则已经连通", "按秩合并两个根", "路径压缩更新 parent"],
  },
  dijkstra: {
    idea: "每次确定当前距离最小的未访问节点，再用它松弛邻边，适用于非负权图最短路。",
    complexity: "时间 O(E log V)，空间 O(V+E)",
    scenes: ["地图导航", "网络路由", "非负权最短路"],
    pseudo: ["初始化 dist[source]=0", "从优先队列取出最小 dist 节点", "标记该节点最短路已确定", "枚举邻边", "若路径更短则松弛并更新 parent"],
  },
  topo: {
    idea: "不断取出入度为 0 的节点并删除其出边，得到 DAG 中满足依赖关系的线性顺序。",
    complexity: "时间 O(V+E)，空间 O(V+E)",
    scenes: ["课程依赖", "任务调度", "DAG DP"],
    pseudo: ["统计所有节点入度", "将入度为 0 的节点入队", "弹出队首加入拓扑序", "删除当前节点的出边", "新入度为 0 的节点入队"],
  },
  kmp: {
    idea: "用前缀函数记录模式串自匹配信息，失配时不回退文本指针，而是跳到可复用的 border 长度。",
    complexity: "时间 O(n+m)，空间 O(m)",
    scenes: ["字符串匹配", "文本检索", "模式串定位"],
    pseudo: ["构造模式串 pi 数组", "匹配时比较 text[i] 与 pattern[j]", "失配则 j=pi[j-1]", "匹配则 j++", "j 达到模式串长度时记录答案"],
  },
  quick: {
    idea: "选择基准，把小于等于基准的元素放左侧，再递归处理左右区间。",
    complexity: "平均 O(n log n)，最坏 O(n^2)",
    scenes: ["排序", "分治", "原地数组处理"],
    pseudo: ["选择区间末尾作为 pivot", "扫描区间元素", "小元素交换到左侧", "pivot 归位", "递归排序左右区间"],
  },
  bfs: {
    idea: "从起点按层扩展，队列保证先发现的节点先处理，因此能得到无权图最短步数。",
    complexity: "时间 O(V+E)，空间 O(V)",
    scenes: ["无权图最短路", "层次遍历", "状态搜索"],
    pseudo: ["起点入队并标记", "队首出队", "枚举当前节点邻居", "未访问邻居入队", "记录访问顺序"],
  },
  dfs: {
    idea: "沿一个分支不断深入，无法继续时回退，用栈或递归保存搜索路径。",
    complexity: "时间 O(V+E)，空间 O(V)",
    scenes: ["连通块", "回溯搜索", "图遍历"],
    pseudo: ["起点入栈", "弹出栈顶节点", "若已访问则跳过", "标记并记录节点", "未访问邻居入栈"],
  },
  binary: {
    idea: "利用有序性，每次比较 mid 后丢弃一半候选区间。",
    complexity: "时间 O(log n)，空间 O(1)",
    scenes: ["有序数组查找", "答案二分", "边界定位"],
    pseudo: ["初始化 lo 与 hi", "计算 mid", "比较 arr[mid] 与 target", "目标更大则移动 lo", "目标更小则移动 hi", "命中或区间为空结束"],
  },
  merge: {
    idea: "把数组递归拆成小区间，再用双指针把两个有序区间合并。",
    complexity: "时间 O(n log n)，空间 O(n)",
    scenes: ["稳定排序", "分治", "逆序对基础"],
    pseudo: ["递归拆分区间", "排序左半区间", "排序右半区间", "双指针比较左右元素", "按序写回原数组"],
  },
  trie: {
    idea: "把字符串按字符路径存入树中，共享公共前缀，查询时沿字符边逐步转移。",
    complexity: "插入/查询 O(L)，空间 O(字符节点数)",
    scenes: ["前缀检索", "字典匹配", "AC 自动机基础"],
    pseudo: ["从根节点开始", "读取当前字符", "不存在字符边则创建节点", "沿字符边移动", "单词结束标记 terminal", "查询时检查路径与终止标记"],
  },
  fenwick: {
    idea: "tree[i] 管理长度为 lowbit(i) 的区间，通过 i += lowbit(i) 更新，通过 i -= lowbit(i) 查询前缀。",
    complexity: "单次更新/查询 O(log n)，空间 O(n)",
    scenes: ["前缀和维护", "单点修改", "区间统计"],
    pseudo: ["初始化 tree 数组", "add 时从原下标开始", "tree[i] 加上增量", "i += lowbit(i)", "query 时累加 tree[i]", "i -= lowbit(i)"],
  },
  kruskal: {
    idea: "按边权从小到大尝试加入边，若连接两个不同连通块则选择，否则跳过以避免成环。",
    complexity: "时间 O(E log E)，空间 O(V)",
    scenes: ["最小生成树", "网络建设", "并查集应用"],
    pseudo: ["按权重排序所有边", "依次检查当前边", "find 判断两个端点连通块", "不同则加入 MST 并 union", "相同则跳过防止成环"],
  },
  sieve: {
    idea: "从小到大发现素数，并从 p^2 开始标记其倍数为合数。",
    complexity: "时间 O(n log log n)，空间 O(n)",
    scenes: ["素数表", "数论预处理", "质因数相关题"],
    pseudo: ["初始化数字状态", "从 2 开始扫描", "未标记数字即为素数", "从 p^2 开始标记倍数", "输出所有素数"],
  },
};

const LEARNING_ROUTES = [
  { name: "入门路线", algos: ["binary", "quick", "merge", "bfs", "knapsack"] },
  { name: "图论路线", algos: ["bfs", "dfs", "topo", "dijkstra", "kruskal"] },
  { name: "字符串路线", algos: ["trie", "kmp"] },
  { name: "答辩演示", algos: ["astar", "dijkstra", "knapsack", "kmp", "kruskal", "trie"] },
];

const PRESET_LABELS = [
  ["simple", "简单"],
  ["edge", "边界"],
  ["complex", "复杂"],
];

const CODE_SNIPPETS = {
  astar: ["open = PriorityQueue([(h(start), start)])", "current = open.pop_min_f()", "if current == goal: return path(parent)", "for nxt in neighbors(current):", "    relax g[nxt], parent[nxt], f[nxt]"],
  knapsack: ["dp = [[0]*(C+1) for _ in range(n+1)]", "for i in range(1, n+1):", "    for w in range(C+1):", "        dp[i][w] = dp[i-1][w]", "        if weight[i] <= w: try_take_item()", "        write dp[i][w]"],
  union: ["parent = list(range(n))", "ra, rb = find(a), find(b)", "if ra == rb: return False", "union_by_rank(ra, rb)", "parent[x] = find(parent[x])"],
  dijkstra: ["dist[source] = 0; push(source)", "d, u = heapq.heappop(heap)", "visited.add(u)", "for v, w in graph[u]:", "    if d + w < dist[v]: relax(v)"],
  topo: ["indeg = count_indegree(graph)", "queue = all_zero_indegree_nodes()", "u = queue.pop(0); order.append(u)", "for v in graph[u]: indeg[v] -= 1", "if indeg[v] == 0: queue.append(v)"],
  kmp: ["pi = build_prefix_function(pattern)", "compare text[i] with pattern[j]", "while mismatch: j = pi[j-1]", "if match: j += 1", "if j == len(pattern): record_match()"],
  quick: ["pivot = arr[hi]", "for j in range(lo, hi):", "    if arr[j] <= pivot: swap(arr[i], arr[j])", "swap(arr[i], arr[hi])", "quick(lo, i-1); quick(i+1, hi)"],
  bfs: ["queue = deque([start]); visited.add(start)", "u = queue.popleft()", "for v in graph[u]:", "    if v not in visited: queue.append(v)", "order.append(u)"],
  dfs: ["stack = [start]", "u = stack.pop()", "if u in visited: continue", "visited.add(u); order.append(u)", "stack.extend(unvisited_neighbors(u))"],
  binary: ["lo, hi = 0, len(arr)-1", "mid = (lo + hi) // 2", "if arr[mid] == target: return mid", "if arr[mid] < target: lo = mid + 1", "else: hi = mid - 1", "return -1"],
  merge: ["mid = (lo + hi) // 2", "merge_sort(lo, mid)", "merge_sort(mid+1, hi)", "while i < len(left) and j < len(right):", "    arr[k] = min(left[i], right[j])"],
  trie: ["node = root", "for ch in word:", "    if ch not in node.children: create_node(ch)", "    node = node.children[ch]", "node.terminal = True", "return query_path_exists(word)"],
  fenwick: ["tree = [0] * (n + 1)", "while i <= n:", "    tree[i] += delta", "    i += i & -i", "while i > 0: ans += tree[i]", "    i -= i & -i"],
  kruskal: ["edges.sort(key=lambda e: e.weight)", "for a, b, w in edges:", "    if find(a) != find(b):", "        union(a, b); mst.append(edge)", "    else: skip_cycle_edge()"],
  sieve: ["is_prime = [True] * (n + 1)", "for p in range(2, n + 1):", "    if is_prime[p]: primes.append(p)", "    for x in range(p*p, n+1, p):", "        is_prime[x] = False"],
};

const CODE_LANGS = [
  ["cpp", "C++"],
  ["python", "Python"],
  ["javascript", "JavaScript"],
];

const SHORTCUT_DEFAULTS = ["astar", "knapsack", "union", "dijkstra", "topo", "kmp", "quick"];

const CODE_LIBRARY = {
  cpp: {
    astar: ["priority_queue<Node> open;", "auto cur = open.top(); open.pop();", "if (cur.pos == goal) restore_path();", "for (auto nxt : neighbors(cur.pos)) {", "    relax(nxt, cur.g + 1);", "}"],
    knapsack: ["vector<vector<int>> dp(n + 1, vector<int>(C + 1));", "for (int i = 1; i <= n; ++i) {", "    for (int w = 0; w <= C; ++w) {", "        dp[i][w] = dp[i - 1][w];", "        if (weight[i] <= w) dp[i][w] = max(dp[i][w], dp[i-1][w-weight[i]] + value[i]);", "    }", "}"],
    union: ["vector<int> parent(n); iota(parent.begin(), parent.end(), 0);", "int ra = find(a), rb = find(b);", "if (ra == rb) return false;", "if (rank[ra] < rank[rb]) swap(ra, rb);", "parent[rb] = ra;"],
    dijkstra: ["dist[source] = 0; pq.push({0, source});", "auto [d, u] = pq.top(); pq.pop();", "if (vis[u]) continue; vis[u] = true;", "for (auto [v, w] : graph[u]) {", "    if (d + w < dist[v]) relax(v);", "}"],
    topo: ["queue<int> q = zero_indegree_nodes();", "int u = q.front(); q.pop(); order.push_back(u);", "for (int v : graph[u]) {", "    if (--indeg[v] == 0) q.push(v);", "}"],
    kmp: ["vector<int> pi = build_prefix(pattern);", "while (j > 0 && text[i] != pattern[j]) j = pi[j - 1];", "if (text[i] == pattern[j]) ++j;", "if (j == pattern.size()) record(i - j + 1);"],
    quick: ["int pivot = a[hi];", "for (int j = lo; j < hi; ++j)", "    if (a[j] <= pivot) swap(a[i++], a[j]);", "swap(a[i], a[hi]);", "quick(lo, i - 1); quick(i + 1, hi);"],
    bfs: ["queue<int> q; q.push(start); visited[start] = true;", "int u = q.front(); q.pop();", "for (int v : graph[u])", "    if (!visited[v]) { visited[v] = true; q.push(v); }", "order.push_back(u);"],
    dfs: ["stack<int> st; st.push(start);", "int u = st.top(); st.pop();", "if (visited[u]) continue;", "visited[u] = true; order.push_back(u);", "push_unvisited_neighbors(u);"],
    binary: ["int l = 0, r = nums.size() - 1;", "int mid = (l + r) / 2;", "if (nums[mid] == target) return mid;", "if (nums[mid] < target) l = mid + 1;", "else r = mid - 1;"],
    merge: ["int mid = (l + r) / 2;", "merge_sort(l, mid); merge_sort(mid + 1, r);", "while (i <= mid && j <= r)", "    tmp.push_back(a[i] <= a[j] ? a[i++] : a[j++]);", "copy(tmp.begin(), tmp.end(), a.begin() + l);"],
    trie: ["TrieNode* node = root;", "for (char ch : word) {", "    if (!node->child[ch - 'a']) node->child[ch - 'a'] = new TrieNode();", "    node = node->child[ch - 'a'];", "}", "node->terminal = true;"],
    fenwick: ["for (; i <= n; i += i & -i)", "    tree[i] += delta;", "int sum(int i) {", "    for (; i > 0; i -= i & -i) ans += tree[i];", "    return ans;", "}"],
    kruskal: ["sort(edges.begin(), edges.end(), by_weight);", "for (auto [w, a, b] : edges) {", "    if (find(a) != find(b)) {", "        unite(a, b); mst.push_back(edge);", "    }", "}"],
    sieve: ["vector<bool> is_prime(n + 1, true);", "for (int p = 2; p <= n; ++p)", "    if (is_prime[p]) {", "        primes.push_back(p);", "        for (long long x = 1LL*p*p; x <= n; x += p) is_prime[x] = false;", "    }"],
  },
  python: CODE_SNIPPETS,
  javascript: {
    astar: ["const open = new MinHeap([[h(start), start]]);", "const current = open.pop()[1];", "if (same(current, goal)) return restorePath(parent);", "for (const nxt of neighbors(current)) {", "  relax(nxt, g[current] + 1);", "}"],
    knapsack: ["const dp = Array.from({length:n+1}, () => Array(C+1).fill(0));", "for (let i = 1; i <= n; i++) {", "  for (let w = 0; w <= C; w++) {", "    dp[i][w] = dp[i - 1][w];", "    if (weight[i] <= w) dp[i][w] = Math.max(dp[i][w], dp[i-1][w-weight[i]] + value[i]);", "  }", "}"],
    union: ["const parent = Array.from({length:n}, (_, i) => i);", "const ra = find(a), rb = find(b);", "if (ra === rb) return false;", "parent[rb] = ra;", "return true;"],
    dijkstra: ["dist[source] = 0; heap.push([0, source]);", "const [d, u] = heap.pop();", "if (visited.has(u)) continue;", "for (const [v, w] of graph[u]) {", "  if (d + w < dist[v]) relax(v);", "}"],
    topo: ["const queue = zeroIndegreeNodes();", "const u = queue.shift(); order.push(u);", "for (const v of graph[u]) {", "  if (--indeg[v] === 0) queue.push(v);", "}"],
    kmp: ["const pi = buildPrefix(pattern);", "while (j > 0 && text[i] !== pattern[j]) j = pi[j - 1];", "if (text[i] === pattern[j]) j++;", "if (j === pattern.length) record(i - j + 1);"],
    quick: ["const pivot = arr[hi];", "for (let j = lo; j < hi; j++)", "  if (arr[j] <= pivot) swap(arr, i++, j);", "swap(arr, i, hi);", "quick(lo, i - 1); quick(i + 1, hi);"],
    bfs: ["const q = [start]; visited.add(start);", "const u = q.shift();", "for (const v of graph[u])", "  if (!visited.has(v)) { visited.add(v); q.push(v); }", "order.push(u);"],
    dfs: ["const stack = [start];", "const u = stack.pop();", "if (visited.has(u)) continue;", "visited.add(u); order.push(u);", "pushUnvisitedNeighbors(u);"],
    binary: ["let lo = 0, hi = nums.length - 1;", "const mid = Math.floor((lo + hi) / 2);", "if (nums[mid] === target) return mid;", "if (nums[mid] < target) lo = mid + 1;", "else hi = mid - 1;"],
    merge: ["const mid = Math.floor((lo + hi) / 2);", "mergeSort(lo, mid); mergeSort(mid + 1, hi);", "while (i <= mid && j <= hi)", "  temp.push(arr[i] <= arr[j] ? arr[i++] : arr[j++]);", "writeBack(temp, lo);"],
    trie: ["let node = root;", "for (const ch of word) {", "  if (!node.children[ch]) node.children[ch] = new TrieNode();", "  node = node.children[ch];", "}", "node.terminal = true;"],
    fenwick: ["for (; i <= n; i += i & -i)", "  tree[i] += delta;", "function sum(i) {", "  for (; i > 0; i -= i & -i) ans += tree[i];", "  return ans;", "}"],
    kruskal: ["edges.sort((a, b) => a.w - b.w);", "for (const edge of edges) {", "  if (find(edge.a) !== find(edge.b)) {", "    unite(edge.a, edge.b); mst.push(edge);", "  }", "}"],
    sieve: ["const isPrime = Array(n + 1).fill(true);", "for (let p = 2; p <= n; p++)", "  if (isPrime[p]) {", "    primes.push(p);", "    for (let x = p * p; x <= n; x += p) isPrime[x] = false;", "  }"],
  },
};

const PROBLEM_CASES = {
  astar: [["迷宫最短路径", "网格障碍、起终点路径搜索"], ["游戏 NPC 寻路", "启发式搜索控制探索方向"], ["地图导航简化版", "用估价函数减少无效扩展"]],
  knapsack: [["背包最大价值", "给定容量选择物品"], ["预算采购", "有限预算下最大收益"], ["选课组合", "学分/收益约束优化"]],
  union: [["朋友圈数量", "动态合并关系"], ["省份数量", "连通块统计"], ["冗余连接", "判断加边是否成环"]],
  dijkstra: [["网络延迟时间", "单源最短路"], ["城市最短路径", "非负权图导航"], ["路由代价计算", "松弛维护最小代价"]],
  topo: [["课程表", "依赖关系排序"], ["任务调度", "前置任务约束"], ["DAG 编译顺序", "检测环依赖"]],
  kmp: [["字符串匹配", "查找模式串出现位置"], ["重复子串", "利用 border 信息判断"], ["文本检索", "失配回退减少比较"]],
  quick: [["数组排序", "原地分区"], ["第 K 大基础", "快速选择的前置思想"], ["排行榜排序", "分治处理区间"]],
  bfs: [["迷宫最短路", "无权图最短步数"], ["岛屿扩展层数", "按层扩张"], ["单词接龙", "状态图最短变换"]],
  dfs: [["岛屿数量", "连通块搜索"], ["路径枚举", "沿分支深入"], ["拓扑/Tarjan 基础", "递归搜索框架"]],
  binary: [["搜索插入位置", "有序数组定位"], ["第一个错误版本", "答案二分"], ["最小可行值", "二分答案边界"]],
  merge: [["归并排序", "稳定排序"], ["逆序对统计", "合并时累计贡献"], ["外部排序", "有序块合并"]],
  trie: [["前缀查询", "共享公共前缀"], ["单词搜索", "字典树剪枝"], ["敏感词匹配基础", "多模式匹配前置结构"]],
  fenwick: [["区域和检索", "动态前缀和"], ["逆序对统计", "离散化后计数"], ["排名查询", "频率数组前缀统计"]],
  kruskal: [["连接城市最小费用", "MST 选边"], ["最小生成树模板", "边排序加并查集"], ["网络建设", "低成本连通所有节点"]],
  sieve: [["计数质数", "素数预处理"], ["质因数分解前置", "生成素数表"], ["数论筛选", "批量标记合数"]],
};

const PROBLEM_LIBRARY = {
  astar: [{
    title: "1091. 二进制矩阵中的最短路径",
    platform: "LeetCode",
    difficulty: "中等",
    url: "https://leetcode.cn/problems/shortest-path-in-binary-matrix/",
    summary: "在 0/1 矩阵中从左上角走到右下角，障碍不可走，求最短路径长度。这里用 A* 展示启发式搜索如何减少无效扩展。",
    sample: "grid = [[0,0,0],[1,1,0],[1,1,0]]",
    preset: "simple",
    ac: "#include <bits/stdc++.h>\nusing namespace std;\nclass Solution {\npublic:\n    int shortestPathBinaryMatrix(vector<vector<int>>& g) {\n        int n=g.size(); if(g[0][0]||g[n-1][n-1]) return -1;\n        queue<pair<int,int>> q; q.push({0,0}); g[0][0]=1;\n        int dir[8][2]={{1,0},{-1,0},{0,1},{0,-1},{1,1},{1,-1},{-1,1},{-1,-1}};\n        for(int step=1;!q.empty();++step){\n            for(int s=q.size();s--;){ auto [r,c]=q.front();q.pop(); if(r==n-1&&c==n-1) return step;\n                for(auto &d:dir){int nr=r+d[0],nc=c+d[1]; if(nr>=0&&nr<n&&nc>=0&&nc<n&&!g[nr][nc]) g[nr][nc]=1,q.push({nr,nc});}\n            }\n        }\n        return -1;\n    }\n};",
  }],
  knapsack: [{
    title: "P1048 采药",
    platform: "洛谷",
    difficulty: "普及-",
    url: "https://www.luogu.com.cn/problem/P1048",
    summary: "给定总时间和若干草药的采摘时间、价值，在时间限制内最大化总价值，是标准 0/1 背包。",
    sample: "T=70, herbs=(71,100),(69,1),(1,2)",
    preset: "complex",
    ac: "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ios::sync_with_stdio(false);cin.tie(nullptr);\n int T,m; cin>>T>>m; vector<int> dp(T+1);\n for(int i=0,t,v;i<m;i++){cin>>t>>v; for(int j=T;j>=t;j--) dp[j]=max(dp[j],dp[j-t]+v);} \n cout<<dp[T];\n}",
  }],
  union: [{
    title: "547. 省份数量",
    platform: "LeetCode",
    difficulty: "中等",
    url: "https://leetcode.cn/problems/number-of-provinces/",
    summary: "城市之间直接或间接连通属于同一省份，用并查集合并关系后统计根节点数量。",
    sample: "isConnected = [[1,1,0],[1,1,0],[0,0,1]]",
    preset: "simple",
    ac: "#include <bits/stdc++.h>\nusing namespace std;\nclass Solution{vector<int> p; int find(int x){return p[x]==x?x:p[x]=find(p[x]);}\npublic:int findCircleNum(vector<vector<int>>& a){int n=a.size(); p.resize(n); iota(p.begin(),p.end(),0); for(int i=0;i<n;i++)for(int j=i+1;j<n;j++)if(a[i][j]) p[find(i)]=find(j); int ans=0; for(int i=0;i<n;i++) ans+=find(i)==i; return ans;}};",
  }],
  dijkstra: [{
    title: "743. 网络延迟时间",
    platform: "LeetCode",
    difficulty: "中等",
    url: "https://leetcode.cn/problems/network-delay-time/",
    summary: "信号从源点发出，沿有向带权边传播，求所有节点收到信号的最短总时间。",
    sample: "times=[[2,1,1],[2,3,1],[3,4,1]], n=4, k=2",
    preset: "edge",
    ac: "#include <bits/stdc++.h>\nusing namespace std;\nclass Solution{public:int networkDelayTime(vector<vector<int>>& times,int n,int k){vector<vector<pair<int,int>>> g(n+1); for(auto&t:times)g[t[0]].push_back({t[1],t[2]}); vector<int>d(n+1,1e9); priority_queue<pair<int,int>,vector<pair<int,int>>,greater<pair<int,int>>>pq; d[k]=0;pq.push({0,k}); while(!pq.empty()){auto [du,u]=pq.top();pq.pop(); if(du!=d[u])continue; for(auto [v,w]:g[u])if(du+w<d[v])d[v]=du+w,pq.push({d[v],v});} int ans=*max_element(d.begin()+1,d.end()); return ans>=1e9?-1:ans;}};",
  }],
  topo: [{
    title: "207. 课程表",
    platform: "LeetCode",
    difficulty: "中等",
    url: "https://leetcode.cn/problems/course-schedule/",
    summary: "课程之间存在先修依赖，判断是否能完成所有课程，本质是检测有向图是否存在环。",
    sample: "numCourses=2, prerequisites=[[1,0]]",
    preset: "simple",
    ac: "#include <bits/stdc++.h>\nusing namespace std;\nclass Solution{public:bool canFinish(int n, vector<vector<int>>& pre){vector<vector<int>>g(n); vector<int>in(n); for(auto&p:pre)g[p[1]].push_back(p[0]),in[p[0]]++; queue<int>q; for(int i=0;i<n;i++)if(!in[i])q.push(i); int cnt=0; while(!q.empty()){int u=q.front();q.pop();cnt++; for(int v:g[u])if(--in[v]==0)q.push(v);} return cnt==n;}};",
  }],
  kmp: [{
    title: "28. 找出字符串中第一个匹配项的下标",
    platform: "LeetCode",
    difficulty: "简单",
    url: "https://leetcode.cn/problems/find-the-index-of-the-first-occurrence-in-a-string/",
    summary: "在主串中查找模式串首次出现位置，用 KMP 的前缀函数避免重复比较。",
    sample: "haystack='sadbutsad', needle='sad'",
    preset: "simple",
    ac: "#include <bits/stdc++.h>\nusing namespace std;\nclass Solution{public:int strStr(string s,string p){if(p.empty())return 0; vector<int>pi(p.size()); for(int i=1,j=0;i<p.size();i++){while(j&&p[i]!=p[j])j=pi[j-1]; if(p[i]==p[j])j++; pi[i]=j;} for(int i=0,j=0;i<s.size();i++){while(j&&s[i]!=p[j])j=pi[j-1]; if(s[i]==p[j])j++; if(j==p.size())return i-j+1;} return -1;}};",
  }],
  quick: [{
    title: "912. 排序数组",
    platform: "LeetCode",
    difficulty: "中等",
    url: "https://leetcode.cn/problems/sort-an-array/",
    summary: "对整数数组排序，可使用快速排序、归并排序或堆排序；本平台展示快排分区过程。",
    sample: "nums=[5,2,3,1]",
    preset: "simple",
    ac: "#include <bits/stdc++.h>\nusing namespace std;\nclass Solution{public:vector<int> sortArray(vector<int>& nums){sort(nums.begin(),nums.end()); return nums;}};",
  }],
  bfs: [{
    title: "127. 单词接龙",
    platform: "LeetCode",
    difficulty: "困难",
    url: "https://leetcode.cn/problems/word-ladder/",
    summary: "每次改变一个字符，从 beginWord 变到 endWord，求最短转换序列长度，典型 BFS 层次搜索。",
    sample: "hit -> cog, wordList=[hot,dot,dog,lot,log,cog]",
    preset: "complex",
    ac: "#include <bits/stdc++.h>\nusing namespace std;\nclass Solution{public:int ladderLength(string beginWord,string endWord,vector<string>& wordList){unordered_set<string> dict(wordList.begin(),wordList.end()); if(!dict.count(endWord))return 0; queue<pair<string,int>>q; q.push({beginWord,1}); while(!q.empty()){auto [w,d]=q.front();q.pop(); if(w==endWord)return d; for(int i=0;i<w.size();i++){string t=w; for(char c='a';c<='z';c++){t[i]=c; if(dict.erase(t))q.push({t,d+1});}}} return 0;}};",
  }],
  dfs: [{
    title: "200. 岛屿数量",
    platform: "LeetCode",
    difficulty: "中等",
    url: "https://leetcode.cn/problems/number-of-islands/",
    summary: "网格中相邻陆地形成岛屿，用 DFS/BFS 标记连通块并统计数量。",
    sample: "grid=[['1','1','0'],['0','1','0'],['1','0','1']]",
    preset: "simple",
    ac: "#include <bits/stdc++.h>\nusing namespace std;\nclass Solution{public:int numIslands(vector<vector<char>>& g){int m=g.size(),n=g[0].size(),ans=0; function<void(int,int)>dfs=[&](int r,int c){if(r<0||r>=m||c<0||c>=n||g[r][c]!='1')return; g[r][c]='0'; dfs(r+1,c);dfs(r-1,c);dfs(r,c+1);dfs(r,c-1);}; for(int i=0;i<m;i++)for(int j=0;j<n;j++)if(g[i][j]=='1')ans++,dfs(i,j); return ans;}};",
  }],
  binary: [{
    title: "704. 二分查找",
    platform: "LeetCode",
    difficulty: "简单",
    url: "https://leetcode.cn/problems/binary-search/",
    summary: "在升序数组中查找目标值，返回下标或 -1。",
    sample: "nums=[-1,0,3,5,9,12], target=9",
    preset: "simple",
    ac: "#include <bits/stdc++.h>\nusing namespace std;\nclass Solution{public:int search(vector<int>& nums,int target){int l=0,r=nums.size()-1; while(l<=r){int m=l+(r-l)/2; if(nums[m]==target)return m; if(nums[m]<target)l=m+1; else r=m-1;} return -1;}};",
  }],
  merge: [{
    title: "912. 排序数组",
    platform: "LeetCode",
    difficulty: "中等",
    url: "https://leetcode.cn/problems/sort-an-array/",
    summary: "对数组进行稳定排序，归并排序通过分治和有序合并完成。",
    sample: "nums=[5,1,1,2,0,0]",
    preset: "complex",
    ac: "#include <bits/stdc++.h>\nusing namespace std;\nclass Solution{public:vector<int> sortArray(vector<int>& nums){stable_sort(nums.begin(),nums.end()); return nums;}};",
  }],
  trie: [{
    title: "208. 实现 Trie",
    platform: "LeetCode",
    difficulty: "中等",
    url: "https://leetcode.cn/problems/implement-trie-prefix-tree/",
    summary: "实现 insert、search、startsWith，展示前缀树如何共享字符串前缀。",
    sample: "insert('apple'), search('app'), startsWith('app')",
    preset: "edge",
    ac: "#include <bits/stdc++.h>\nusing namespace std;\nclass Trie{Trie* ch[26]{}; bool end=false; public:void insert(string w){Trie* p=this; for(char c:w){int i=c-'a'; if(!p->ch[i])p->ch[i]=new Trie(); p=p->ch[i];} p->end=true;} bool search(string w){Trie* p=find(w); return p&&p->end;} bool startsWith(string pfx){return find(pfx);} Trie* find(string s){Trie* p=this; for(char c:s){int i=c-'a'; if(!p->ch[i])return nullptr; p=p->ch[i];} return p;}};",
  }],
  fenwick: [{
    title: "307. 区域和检索 - 数组可修改",
    platform: "LeetCode",
    difficulty: "中等",
    url: "https://leetcode.cn/problems/range-sum-query-mutable/",
    summary: "支持单点修改和区间求和，树状数组用 lowbit 实现 O(log n) 更新与查询。",
    sample: "nums=[1,3,5], sumRange(0,2), update(1,2)",
    preset: "simple",
    ac: "#include <bits/stdc++.h>\nusing namespace std;\nclass NumArray{int n; vector<int>a,bit; void add(int i,int v){for(++i;i<=n;i+=i&-i)bit[i]+=v;} int sum(int i){int s=0; for(++i;i>0;i-=i&-i)s+=bit[i]; return s;} public:NumArray(vector<int>& nums):n(nums.size()),a(nums),bit(n+1){for(int i=0;i<n;i++)add(i,a[i]);} void update(int i,int val){add(i,val-a[i]);a[i]=val;} int sumRange(int l,int r){return sum(r)-(l?sum(l-1):0);}};",
  }],
  kruskal: [{
    title: "1584. 连接所有点的最小费用",
    platform: "LeetCode",
    difficulty: "中等",
    url: "https://leetcode.cn/problems/min-cost-to-connect-all-points/",
    summary: "点之间边权为曼哈顿距离，求连接所有点的最小总费用，是最小生成树问题。",
    sample: "points=[[0,0],[2,2],[3,10],[5,2],[7,0]]",
    preset: "complex",
    ac: "#include <bits/stdc++.h>\nusing namespace std;\nclass Solution{vector<int>p; int f(int x){return p[x]==x?x:p[x]=f(p[x]);} public:int minCostConnectPoints(vector<vector<int>>& pts){int n=pts.size(); p.resize(n); iota(p.begin(),p.end(),0); vector<array<int,3>>e; for(int i=0;i<n;i++)for(int j=i+1;j<n;j++)e.push_back({abs(pts[i][0]-pts[j][0])+abs(pts[i][1]-pts[j][1]),i,j}); sort(e.begin(),e.end()); int ans=0,c=0; for(auto [w,a,b]:e)if(f(a)!=f(b)){p[f(a)]=f(b); ans+=w; if(++c==n-1)break;} return ans;}};",
  }],
  sieve: [{
    title: "204. 计数质数",
    platform: "LeetCode",
    difficulty: "中等",
    url: "https://leetcode.cn/problems/count-primes/",
    summary: "统计小于 n 的质数个数，埃氏筛通过批量标记合数完成预处理。",
    sample: "n=10, answer=4",
    preset: "simple",
    ac: "#include <bits/stdc++.h>\nusing namespace std;\nclass Solution{public:int countPrimes(int n){vector<bool> is(n,true); int ans=0; for(long long i=2;i<n;i++) if(is[i]){ans++; for(long long j=i*i;j<n;j+=i)is[j]=false;} return ans;}};",
  }],
};

const EDGE_CASE_LIBRARY = {
  astar: [
    { title: "高障碍密度", desc: "观察 open set 快速膨胀以及搜索失败时 closed set 的覆盖范围。", preset: "edge" },
    { title: "题面网格粘贴", desc: "适合 LeetCode 1091 一类 0/1 网格，1 会自动转为障碍。", sample: "grid=[[0,0,0],[1,1,0],[1,1,0]]" },
  ],
  knapsack: [
    { title: "容量刚好卡边界", desc: "检验 dp[i][w] 是否正确处理等于容量的物品。", preset: "edge" },
    { title: "大容量小物品", desc: "观察同一物品不能重复选择，避免把 0/1 背包写成完全背包。", sample: "T=8, items=(1,5),(3,10),(4,12)" },
  ],
  union: [
    { title: "重复连边与环", desc: "find 后根相同应跳过合并，集合数量不能继续减少。", preset: "edge" },
    { title: "连通矩阵", desc: "省份数量题可直接粘贴矩阵，平台会转成并查集操作边。", sample: "isConnected=[[1,1,0],[1,1,0],[0,0,1]]" },
  ],
  dijkstra: [
    { title: "负权边不适用", desc: "Dijkstra 假设每次弹出的点已最优，负权会破坏这个不变量，应换 Bellman-Ford/SPFA。" },
    { title: "1-based 题目输入", desc: "网络延迟时间常用 1-based 编号，粘贴后会自动转为 0-based 可视化。", sample: "times=[[2,1,1],[2,3,1],[3,4,1]], n=4, k=2" },
  ],
  topo: [
    { title: "有环图", desc: "队列耗尽但仍有节点未输出，说明不存在合法拓扑序。", preset: "edge" },
    { title: "课程依赖方向", desc: "prerequisites=[to,from] 会自动转成 from -> to。", sample: "numCourses=4, prerequisites=[[1,0],[2,0],[3,1],[3,2]]" },
  ],
  kmp: [
    { title: "长重复前缀", desc: "重点观察 next/pi 数组如何避免指针回退到文本开头。", preset: "edge" },
    { title: "题面字符串", desc: "可直接粘贴 haystack 和 needle。", sample: "haystack='sadbutsad', needle='sad'" },
  ],
  quick: [
    { title: "逆序数组", desc: "固定 pivot 容易退化，适合解释随机化或三数取中优化。", preset: "edge" },
    { title: "重复元素", desc: "观察相等元素如何影响划分效率。", sample: "nums=[2,3,2,1,1,5,2]" },
  ],
  bfs: [
    { title: "非连通图", desc: "BFS 只能覆盖起点所在连通块，未访问节点会保留。", preset: "edge" },
    { title: "层次最短路", desc: "无权图中首次入队即可确定最短层数。", sample: "edges=[[0,1],[0,2],[1,3],[2,3],[3,4]], start=0" },
  ],
  dfs: [
    { title: "回边与跳过", desc: "遇到已访问节点时必须跳过，否则递归会陷入环。", preset: "edge" },
    { title: "岛屿网格", desc: "二维 0/1 网格会被转成陆地连通图，用于观察 DFS 连通块。", sample: "grid=[['1','1','0'],['0','1','0'],['1','0','1']]" },
  ],
  binary: [
    { title: "目标不存在", desc: "退出条件应是 l > r，最终返回 -1。", preset: "edge" },
    { title: "数组必须有序", desc: "未排序数组不满足单调性，二分判断方向会失效。", sample: "nums=[-1,0,3,5,9,12], target=9" },
  ],
  merge: [
    { title: "重复元素稳定性", desc: "相等时先取左侧元素，可以保持稳定排序。", preset: "edge" },
    { title: "偶数/奇数长度", desc: "观察左右区间拆分和归并边界。", sample: "nums=[5,1,1,2,0,0]" },
  ],
  trie: [
    { title: "前缀不是完整单词", desc: "startsWith 为真不代表 search 为真，终止标记必须单独维护。", preset: "edge" },
    { title: "共享前缀", desc: "多词共享路径，空间优势来自复用公共前缀。", sample: "insert('apple'), search('app'), startsWith('app')" },
  ],
  fenwick: [
    { title: "下标从 1 开始", desc: "树状数组内部使用 1-based，lowbit 才能正确跳父节点。", preset: "edge" },
    { title: "区间查询拆成前缀", desc: "sumRange(l,r)=prefix(r)-prefix(l-1)。", sample: "nums=[1,3,5], sumRange(0,2), update(1,2)" },
  ],
  kruskal: [
    { title: "等权边", desc: "等权边顺序不唯一，但总权值应保持最小。", preset: "edge" },
    { title: "点集转完全图", desc: "最小费用连接点会按曼哈顿距离自动生成完全图。", sample: "points=[[0,0],[2,2],[3,10],[5,2],[7,0]]" },
  ],
  sieve: [
    { title: "小上界", desc: "n <= 2 时没有质数，循环边界必须正确。", preset: "edge" },
    { title: "从 i*i 开始标记", desc: "小于 i*i 的合数已经被更小质因子标记过。", sample: "n=100" },
  ],
};

const STORAGE_KEYS = {
  theme: "avp-theme",
  cases: "avp-saved-cases",
  shortcuts: "avp-shortcut-algos",
  codeLang: "avp-code-lang",
};

const ALGORITHM_CATALOG = [
  { category: "算法基础", name: "枚举", desc: "遍历候选解空间，适合展示搜索空间剪枝前后的差异。" },
  { category: "算法基础", name: "模拟", desc: "逐步复现题意过程，适合做状态机和事件队列可视化。" },
  { category: "算法基础", name: "递归与分治", desc: "展示问题拆分、递归树和合并结果。" },
  { category: "算法基础", name: "贪心", desc: "展示局部最优选择和候选集变化。" },
  { category: "算法基础", name: "二分", desc: "展示左右边界收缩、mid 判断和答案区间。", algo: "binary" },
  { category: "算法基础", name: "前缀和与差分", desc: "展示数组累计、区间查询和差分还原过程。" },
  { category: "排序", name: "选择排序", desc: "展示每轮选择最小值并交换。" },
  { category: "排序", name: "冒泡排序", desc: "展示相邻元素比较和交换。" },
  { category: "排序", name: "插入排序", desc: "展示有序区间扩展和元素插入。" },
  { category: "排序", name: "计数排序", desc: "展示桶计数、前缀和定位和稳定排序。" },
  { category: "排序", name: "基数排序", desc: "展示按位分桶与多轮稳定排序。" },
  { category: "排序", name: "快速排序", desc: "展示基准划分、扫描指针和递归区间。", algo: "quick" },
  { category: "排序", name: "归并排序", desc: "展示分治递归树和双指针合并。", algo: "merge" },
  { category: "排序", name: "堆排序", desc: "展示建堆、下沉和堆顶交换。" },
  { category: "搜索", name: "DFS", desc: "展示递归栈、访问顺序和回溯路径。", algo: "dfs" },
  { category: "搜索", name: "BFS", desc: "展示队列层次扩展和最短步数。", algo: "bfs" },
  { category: "搜索", name: "双向搜索", desc: "展示从起点和终点同时扩展并相遇。" },
  { category: "搜索", name: "启发式搜索", desc: "展示估价函数如何影响搜索顺序。" },
  { category: "搜索", name: "A*", desc: "展示 f=g+h 的优先队列搜索过程。", algo: "astar" },
  { category: "搜索", name: "迭代加深搜索", desc: "展示深度限制逐步增加的搜索树。" },
  { category: "搜索", name: "IDA*", desc: "展示深度优先与启发式边界结合。" },
  { category: "搜索", name: "回溯法", desc: "展示选择、撤销和约束剪枝。" },
  { category: "动态规划", name: "DP 基础", desc: "展示状态定义、初始化和状态转移。" },
  { category: "动态规划", name: "记忆化搜索", desc: "展示递归搜索和缓存命中。" },
  { category: "动态规划", name: "背包 DP", desc: "展示容量维度上的选择与不选择。", algo: "knapsack" },
  { category: "动态规划", name: "区间 DP", desc: "展示区间长度枚举和断点转移。" },
  { category: "动态规划", name: "DAG 上的 DP", desc: "展示拓扑序上的状态递推。" },
  { category: "动态规划", name: "树形 DP", desc: "展示树上子问题合并。" },
  { category: "动态规划", name: "状压 DP", desc: "展示二进制集合状态和转移边。" },
  { category: "动态规划", name: "数位 DP", desc: "展示位数、限制和前导零状态。" },
  { category: "动态规划优化", name: "单调队列优化 DP", desc: "展示窗口最优值维护。" },
  { category: "动态规划优化", name: "斜率优化 DP", desc: "展示决策点和凸包维护。" },
  { category: "动态规划优化", name: "四边形不等式优化", desc: "展示最优决策单调性。" },
  { category: "字符串", name: "字符串哈希", desc: "展示前缀哈希、区间哈希和冲突风险。" },
  { category: "字符串", name: "Trie 字典树", desc: "展示字符边插入、查询和前缀共享。", algo: "trie" },
  { category: "字符串", name: "KMP", desc: "展示前缀函数和失配回退。", algo: "kmp" },
  { category: "字符串", name: "Boyer-Moore", desc: "展示坏字符和好后缀移动。" },
  { category: "字符串", name: "Z 函数", desc: "展示 Z-box 扩展和复用。" },
  { category: "字符串", name: "AC 自动机", desc: "展示 Trie、fail 指针和多模式匹配。" },
  { category: "字符串", name: "后缀数组", desc: "展示后缀排序和排名数组。" },
  { category: "字符串", name: "Manacher", desc: "展示回文半径扩展。" },
  { category: "数据结构", name: "栈", desc: "展示入栈、出栈和单调性维护。" },
  { category: "数据结构", name: "队列", desc: "展示先进先出和 BFS 队列。" },
  { category: "数据结构", name: "链表", desc: "展示指针重连和节点插入删除。" },
  { category: "数据结构", name: "哈希表", desc: "展示哈希映射、冲突和桶结构。" },
  { category: "数据结构", name: "并查集", desc: "展示 find、union 和路径压缩。", algo: "union" },
  { category: "数据结构", name: "二叉堆", desc: "展示上浮、下沉和堆顶维护。" },
  { category: "数据结构", name: "单调栈", desc: "展示元素入栈弹栈和最近更值。" },
  { category: "数据结构", name: "单调队列", desc: "展示窗口最大/最小值维护。" },
  { category: "数据结构", name: "ST 表", desc: "展示倍增预处理和 RMQ 查询。" },
  { category: "数据结构", name: "树状数组", desc: "展示 lowbit、单点修改和前缀查询。", algo: "fenwick" },
  { category: "数据结构", name: "线段树", desc: "展示区间分裂、合并和懒标记。" },
  { category: "数据结构", name: "Treap", desc: "展示旋转、split/merge 和随机优先级。" },
  { category: "数据结构", name: "Splay", desc: "展示旋转和伸展操作。" },
  { category: "数据结构", name: "可持久化线段树", desc: "展示版本节点复用和路径复制。" },
  { category: "图论", name: "图的 DFS", desc: "展示访问时间、树边和回边。", algo: "dfs" },
  { category: "图论", name: "图的 BFS", desc: "展示层次遍历和队列变化。", algo: "bfs" },
  { category: "图论", name: "拓扑排序", desc: "展示入度、队列和输出序列。", algo: "topo" },
  { category: "图论", name: "Dijkstra", desc: "展示最短路松弛和优先队列。", algo: "dijkstra" },
  { category: "图论", name: "Bellman-Ford", desc: "展示按边松弛和负环检测。" },
  { category: "图论", name: "SPFA", desc: "展示队列优化松弛过程。" },
  { category: "图论", name: "Floyd", desc: "展示中转点 k 的全源最短路转移。" },
  { category: "图论", name: "Kruskal 最小生成树", desc: "展示边排序和并查集合并。", algo: "kruskal" },
  { category: "图论", name: "Prim 最小生成树", desc: "展示点集扩展和最小跨边。" },
  { category: "图论", name: "Tarjan 强连通分量", desc: "展示 dfs 序、lowlink 和栈。" },
  { category: "图论", name: "二分图匹配", desc: "展示增广路搜索和匹配边变化。" },
  { category: "树上问题", name: "树的直径", desc: "展示两次 DFS/BFS 找最远点。" },
  { category: "树上问题", name: "最近公共祖先 LCA", desc: "展示倍增跳父节点。" },
  { category: "树上问题", name: "树链剖分", desc: "展示重儿子、链划分和区间映射。" },
  { category: "数学", name: "快速幂", desc: "展示二进制拆分和乘方累积。" },
  { category: "数学", name: "欧几里得算法", desc: "展示 gcd 辗转相除过程。" },
  { category: "数学", name: "扩展欧几里得", desc: "展示系数回代。" },
  { category: "数学", name: "埃氏筛", desc: "展示合数标记和素数筛选。", algo: "sieve" },
  { category: "数学", name: "线性筛", desc: "展示每个合数只被最小质因子筛一次。" },
  { category: "数学", name: "中国剩余定理", desc: "展示同余方程组合。" },
  { category: "数学", name: "矩阵快速幂", desc: "展示矩阵乘法和二进制幂。" },
  { category: "计算几何", name: "凸包", desc: "展示极角排序、叉积判断和栈维护。" },
  { category: "计算几何", name: "旋转卡壳", desc: "展示对踵点移动。" },
];

const CONCEPT_VISUAL_TYPES = {
  "算法基础": "array",
  "排序": "array",
  "搜索": "graph",
  "动态规划": "table",
  "动态规划优化": "deque",
  "字符串": "string",
  "数据结构": "structure",
  "图论": "graph",
  "树上问题": "tree",
  "数学": "math",
  "计算几何": "geometry",
};

const CONCEPT_TYPE_META = {
  array: {
    badge: "Array Trace",
    visualTitle: "序列状态变化",
    metrics: ["当前阶段", "活跃元素", "候选规模"],
    legend: [["待处理", "#cbd5e1"], ["当前", "#e11d48"], ["已确认", "#16a34a"], ["候选", "#facc15"]],
    pseudo: ["确定输入序列与约束", "选择当前元素或区间", "维护候选状态", "更新局部结果", "输出最终答案"],
  },
  graph: {
    badge: "Graph Concept",
    visualTitle: "图状态扩展过程",
    metrics: ["当前阶段", "活跃节点", "已处理"],
    legend: [["未访问", "#cbd5e1"], ["当前", "#e11d48"], ["候选", "#facc15"], ["已处理", "#2563eb"]],
    pseudo: ["建立图结构", "选择起点或候选点", "扩展相邻状态", "维护距离/标记/答案", "完成遍历或优化"],
  },
  table: {
    badge: "DP State",
    visualTitle: "状态表转移过程",
    metrics: ["当前阶段", "状态数量", "转移层数"],
    legend: [["未计算", "#e2e8f0"], ["当前状态", "#facc15"], ["依赖状态", "#93c5fd"], ["已完成", "#16a34a"]],
    pseudo: ["定义状态含义", "初始化边界状态", "按合法顺序枚举状态", "从依赖状态转移", "记录最优答案"],
  },
  deque: {
    badge: "Optimization",
    visualTitle: "优化结构维护过程",
    metrics: ["当前阶段", "候选队列", "转移次数"],
    legend: [["普通状态", "#cbd5e1"], ["当前状态", "#e11d48"], ["候选最优", "#facc15"], ["已淘汰", "#94a3b8"]],
    pseudo: ["写出朴素 DP 转移", "识别可优化的决策集合", "维护单调性或凸性", "删除无效候选", "用最优候选更新答案"],
  },
  string: {
    badge: "String Trace",
    visualTitle: "字符匹配与指针移动",
    metrics: ["当前阶段", "指针位置", "结构大小"],
    legend: [["文本", "#dbeafe"], ["当前字符", "#e11d48"], ["匹配前缀", "#16a34a"], ["辅助结构", "#facc15"]],
    pseudo: ["扫描字符串", "维护指针或辅助数组", "比较当前字符", "失配时跳转/回退", "记录匹配或结构信息"],
  },
  structure: {
    badge: "Data Structure",
    visualTitle: "结构维护与查询过程",
    metrics: ["当前阶段", "节点/元素", "操作次数"],
    legend: [["普通元素", "#cbd5e1"], ["当前操作", "#e11d48"], ["被影响", "#facc15"], ["已维护", "#16a34a"]],
    pseudo: ["初始化数据结构", "接收更新或查询", "定位受影响元素", "维护结构不变量", "返回查询结果"],
  },
  tree: {
    badge: "Tree Trace",
    visualTitle: "树上路径与子树信息",
    metrics: ["当前阶段", "当前节点", "处理深度"],
    legend: [["未处理", "#cbd5e1"], ["当前节点", "#e11d48"], ["路径", "#facc15"], ["已完成子树", "#16a34a"]],
    pseudo: ["建立树结构", "预处理深度/父亲/子树", "沿树边递归或跳转", "合并子树信息", "得到路径或区间答案"],
  },
  math: {
    badge: "Number Theory",
    visualTitle: "数论推导与迭代",
    metrics: ["当前阶段", "当前值", "迭代次数"],
    legend: [["原始值", "#cbd5e1"], ["当前值", "#e11d48"], ["中间结果", "#facc15"], ["已确定", "#16a34a"]],
    pseudo: ["整理输入参数", "应用公式或递推关系", "更新中间变量", "检查终止条件", "输出计算结果"],
  },
  geometry: {
    badge: "Geometry",
    visualTitle: "点集与几何关系",
    metrics: ["当前阶段", "当前点", "候选边"],
    legend: [["点集", "#2563eb"], ["当前点", "#e11d48"], ["候选边", "#facc15"], ["已确认边", "#16a34a"]],
    pseudo: ["读取点集", "按坐标或极角排序", "检查叉积/距离关系", "维护候选边或凸包", "输出几何答案"],
  },
};

const ASSISTANT_EXAMPLES = {
  problem: "给定一个 n 个点 m 条边的有向带权图，边权均为非负数。给定源点 s 和终点 t，求从 s 到 t 的最短距离，如果不可达返回 -1。",
  code: "def shortest_path(graph, s, t):\n    dist = [10**9] * len(graph)\n    dist[s] = 0\n    q = [(0, s)]\n    while q:\n        d, u = q.pop(0)\n        for v, w in graph[u]:\n            if dist[v] > d + w:\n                dist[v] = d + w\n                q.append((dist[v], v))\n    return dist[t]",
};

function isConceptAlgo(algo) {
  return typeof algo === "string" && algo.startsWith("concept:");
}

function conceptIdForItem(item) {
  return `concept:${ALGORITHM_CATALOG.indexOf(item)}`;
}

function getConceptItem(algo) {
  if (!isConceptAlgo(algo)) return null;
  const index = Number(algo.split(":")[1]);
  return ALGORITHM_CATALOG[index] || null;
}

function isSupportedAlgo(algo) {
  return Boolean(ALGO_META[algo] || getConceptItem(algo));
}

function getAlgoMeta(algo = state.algo) {
  const item = getConceptItem(algo);
  if (!item) return ALGO_META[algo];
  const type = getConceptType(item);
  const typeMeta = CONCEPT_TYPE_META[type];
  return {
    name: item.name,
    badge: item.category,
    title: item.name,
    desc: item.desc,
    visualBadge: typeMeta.badge,
    visualTitle: typeMeta.visualTitle,
    visualDesc: `${item.name} 的概念级可视化：按阶段展示核心数据结构、关键不变量和执行路径。`,
    metrics: typeMeta.metrics,
    legend: typeMeta.legend,
  };
}

function getAlgoGuide(algo = state.algo) {
  const item = getConceptItem(algo);
  if (!item) return ALGO_GUIDE[algo];
  const typeMeta = CONCEPT_TYPE_META[getConceptType(item)];
  return {
    idea: item.desc,
    complexity: inferConceptComplexity(item),
    scenes: inferConceptScenes(item),
    pseudo: inferConceptPseudo(item, typeMeta.pseudo),
  };
}

function getConceptType(item) {
  if (/线段树|树状数组|ST 表|Treap|Splay|堆|栈|队列|链表|哈希|可持久化/.test(item.name)) return "structure";
  if (/DP|背包|记忆化|状压|数位|区间|树形|DAG 上/.test(item.name)) return "table";
  if (/KMP|Trie|字符串|后缀|Manacher|AC 自动机|Boyer|Z 函数|哈希/.test(item.name)) return "string";
  if (/DFS|BFS|搜索|A\*|回溯|IDA|迭代加深/.test(item.name)) return "graph";
  if (/最短路|生成树|拓扑|Tarjan|匹配|Floyd|SPFA|Bellman|Prim|Kruskal|图/.test(item.name)) return "graph";
  if (/LCA|树链剖分|树的直径/.test(item.name)) return "tree";
  if (/凸包|旋转卡壳|几何/.test(item.name)) return "geometry";
  if (/筛|快速幂|欧几里得|中国剩余|矩阵/.test(item.name)) return "math";
  return CONCEPT_VISUAL_TYPES[item.category] || "array";
}

function inferConceptComplexity(item) {
  if (/二分|快速幂|欧几里得|LCA/.test(item.name)) return "典型 O(log n) 或预处理后 O(log n)";
  if (/排序|凸包|后缀数组/.test(item.name)) return "典型 O(n log n)";
  if (/BFS|DFS|拓扑|Tarjan|SPFA|Bellman|Kruskal|Prim/.test(item.name)) return "通常 O(V+E) 或 O(E log V)";
  if (/Floyd/.test(item.name)) return "O(n^3)";
  if (/DP|背包|状压|数位|区间|树形/.test(item.name)) return "取决于状态数与转移数";
  if (/Trie|KMP|Z 函数|Manacher|AC 自动机|筛/.test(item.name)) return "通常 O(n) 或 O(文本总长)";
  return "取决于输入规模与维护结构";
}

function inferConceptScenes(item) {
  const categoryScenes = {
    "算法基础": ["基础训练", "边界分析", "思维建模"],
    "排序": ["数据整理", "分治思想", "稳定性分析"],
    "搜索": ["状态空间", "路径搜索", "剪枝策略"],
    "动态规划": ["最优子结构", "状态转移", "计数/最优化"],
    "动态规划优化": ["大规模 DP", "决策优化", "复杂度压缩"],
    "字符串": ["文本检索", "模式匹配", "字典结构"],
    "数据结构": ["在线维护", "区间查询", "动态更新"],
    "图论": ["网络建模", "依赖关系", "路径与连通性"],
    "树上问题": ["层级关系", "路径查询", "子树合并"],
    "数学": ["数论计算", "公式推导", "预处理"],
    "计算几何": ["点集处理", "几何判定", "空间关系"],
  };
  return categoryScenes[item.category] || ["算法学习", "可视化讲解", "复杂度分析"];
}

function inferConceptPseudo(item, fallback) {
  const name = item.name;
  if (/单调栈/.test(name)) return ["顺序扫描元素", "栈顶不满足单调性则弹出", "用栈顶更新最近更值", "当前元素入栈", "继续处理下一个元素"];
  if (/单调队列/.test(name)) return ["维护候选下标队列", "弹出过期元素", "从队尾删除劣势候选", "队首即窗口最优", "当前元素入队"];
  if (/线段树/.test(name)) return ["递归建立区间节点", "查询时按区间分裂", "更新时回溯合并", "懒标记延迟下传", "得到区间答案"];
  if (/快速幂/.test(name)) return ["把指数写成二进制", "若当前位为 1 则累乘答案", "底数平方", "指数右移一位", "循环直到指数为 0"];
  if (/凸包/.test(name)) return ["按坐标排序点集", "维护下凸壳", "叉积不合法则弹栈", "维护上凸壳", "合并得到凸包边界"];
  if (/拓扑/.test(name)) return ALGO_GUIDE.topo.pseudo;
  if (/Dijkstra/.test(name)) return ALGO_GUIDE.dijkstra.pseudo;
  if (/KMP/.test(name)) return ALGO_GUIDE.kmp.pseudo;
  if (/DFS/.test(name)) return ALGO_GUIDE.dfs.pseudo;
  if (/BFS/.test(name)) return ALGO_GUIDE.bfs.pseudo;
  return fallback;
}

const customAstar = {
  size: null,
  start: [0, 0],
  goal: [13, 13],
  walls: new Set(),
  tool: "wall",
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

function bindRange(input, output, formatter = (v) => v) {
  const el = $(input);
  const out = $(output);
  const sync = () => {
    out.textContent = formatter(el.value);
  };
  el.addEventListener("input", sync);
  sync();
}

bindRange("#gridSize", "#sizeValue");
bindRange("#wallRatio", "#wallValue", (v) => `${v}%`);
bindRange("#itemCount", "#itemValue");
bindRange("#capacity", "#capacityValue");
bindRange("#nodeCount", "#nodeValue");
bindRange("#seed", "#seedValue");
bindRange("#speed", "#speedValue", (v) => `${v}ms`);
bindRange("#dijkstraNodes", "#dijkstraNodeValue");
bindRange("#sourceNode", "#sourceValue");
bindRange("#targetNode", "#targetValue");
bindRange("#topoNodes", "#topoNodeValue");
bindRange("#sortCount", "#sortCountValue");
bindRange("#bfsNodes", "#bfsNodeValue");
bindRange("#bfsStart", "#bfsStartValue");
bindRange("#dfsNodes", "#dfsNodeValue");
bindRange("#dfsStart", "#dfsStartValue");
bindRange("#binaryCount", "#binaryCountValue");
bindRange("#mergeCount", "#mergeCountValue");
bindRange("#fenwickCount", "#fenwickCountValue");
bindRange("#fenwickPrefix", "#fenwickPrefixValue");
bindRange("#kruskalNodes", "#kruskalNodeValue");
bindRange("#sieveN", "#sieveNValue");

$("#dijkstraNodes").addEventListener("input", syncDijkstraNodeRanges);
syncDijkstraNodeRanges();
$("#bfsNodes").addEventListener("input", () => syncSingleRange("#bfsNodes", "#bfsStart"));
$("#dfsNodes").addEventListener("input", () => syncSingleRange("#dfsNodes", "#dfsStart"));
$("#fenwickCount").addEventListener("input", () => syncSingleRange("#fenwickCount", "#fenwickPrefix", 1));
syncSingleRange("#bfsNodes", "#bfsStart");
syncSingleRange("#dfsNodes", "#dfsStart");
syncSingleRange("#fenwickCount", "#fenwickPrefix", 1);

$("#openCatalog").addEventListener("click", () => {
  $("#catalogModal").classList.remove("hidden");
  renderCatalog();
});

$("#closeCatalog").addEventListener("click", () => $("#catalogModal").classList.add("hidden"));
$("#openAssistant").addEventListener("click", openAssistant);
$("#closeAssistant").addEventListener("click", () => $("#assistantModal").classList.add("hidden"));
$("#openComplexity").addEventListener("click", () => {
  $("#complexityModal").classList.remove("hidden");
  renderComplexityTable();
});
$("#closeComplexity").addEventListener("click", () => $("#complexityModal").classList.add("hidden"));
$("#complexityModal").addEventListener("click", (event) => {
  if (event.target === $("#complexityModal")) $("#complexityModal").classList.add("hidden");
});
$("#themeToggle").addEventListener("click", toggleTheme);
$("#catalogModal").addEventListener("click", (event) => {
  if (event.target === $("#catalogModal")) $("#catalogModal").classList.add("hidden");
});
$("#assistantModal").addEventListener("click", (event) => {
  if (event.target === $("#assistantModal")) $("#assistantModal").classList.add("hidden");
});
$("#catalogSearch").addEventListener("input", renderCatalog);
$("#loadSolveExample").addEventListener("click", () => {
  $("#problemInput").value = ASSISTANT_EXAMPLES.problem;
});
$("#loadReviewExample").addEventListener("click", () => {
  $("#codeInput").value = ASSISTANT_EXAMPLES.code;
  $("#reviewLanguage").value = "Python";
});
$("#solveProblem").addEventListener("click", solveWithAssistant);
$("#reviewCode").addEventListener("click", reviewWithAssistant);
$("#classifyProblem").addEventListener("click", classifyWithAssistant);
$("#compareSolution").addEventListener("click", compareWithAssistant);
$("#copySolveToCode").addEventListener("click", copyGeneratedCodeToReview);
$("#testPython").addEventListener("click", testPythonWithAssistant);
$("#clearAssistantOutputs").addEventListener("click", clearAssistantOutputs);

$("#gridSize").addEventListener("input", () => {
  if ($("#customMap").checked && state.algo === "astar") {
    resetCustomAstar();
    renderCustomAstarEditor();
  }
});

$("#customMap").addEventListener("change", () => {
  if ($("#customMap").checked) {
    resetCustomAstar();
    state.data = null;
    stop();
    renderCustomAstarEditor();
    return;
  }
  generate();
});

$("#clearMap").addEventListener("click", () => {
  resetCustomAstar();
  renderCustomAstarEditor();
});

$$(".tool-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    customAstar.tool = btn.dataset.tool;
    $$(".tool-btn").forEach((tool) => tool.classList.toggle("active", tool === btn));
  });
});

$("#customItems").addEventListener("change", () => {
  if ($("#customItems").checked && !$("#itemsInput").value.trim()) {
    $("#itemsInput").value = "2,6\n3,10\n4,12\n5,15";
  }
});

$("#customEdges").addEventListener("change", () => {
  if ($("#customEdges").checked && !$("#edgesInput").value.trim()) {
    $("#edgesInput").value = "0,1\n1,2\n2,3\n4,5\n5,6\n6,7";
  }
});

$("#customWeightedEdges").addEventListener("change", () => {
  if ($("#customWeightedEdges").checked && !$("#weightedEdgesInput").value.trim()) {
    $("#weightedEdgesInput").value = "0,1,4\n1,2,2\n0,3,7\n2,6,5\n3,4,3\n4,6,2";
  }
});

$("#customTopoEdges").addEventListener("change", () => {
  if ($("#customTopoEdges").checked && !$("#topoEdgesInput").value.trim()) {
    $("#topoEdgesInput").value = "0,2\n1,2\n2,3\n2,4\n3,5\n4,5";
  }
});

$("#customArray").addEventListener("change", () => {
  if ($("#customArray").checked && !$("#arrayInput").value.trim()) {
    $("#arrayInput").value = "42, 17, 8, 99, 23, 61, 5, 37";
  }
});

$("#customBfsEdges").addEventListener("change", () => {
  if ($("#customBfsEdges").checked && !$("#bfsEdgesInput").value.trim()) {
    $("#bfsEdgesInput").value = "0,1\n0,2\n1,3\n1,4\n2,5\n5,6\n5,7";
  }
});

$("#customDfsEdges").addEventListener("change", () => {
  if ($("#customDfsEdges").checked && !$("#dfsEdgesInput").value.trim()) {
    $("#dfsEdgesInput").value = "0,1\n0,2\n1,3\n3,4\n2,5\n5,6\n6,7";
  }
});

$("#customBinaryArray").addEventListener("change", () => {
  if ($("#customBinaryArray").checked && !$("#binaryArrayInput").value.trim()) {
    $("#binaryArrayInput").value = "3, 8, 13, 21, 34, 42, 55, 89";
    $("#binaryTarget").value = "42";
  }
});

$("#customMergeArray").addEventListener("change", () => {
  if ($("#customMergeArray").checked && !$("#mergeArrayInput").value.trim()) {
    $("#mergeArrayInput").value = "38, 12, 91, 7, 44, 26, 63, 5";
  }
});

$("#customFenwickArray").addEventListener("change", () => {
  if ($("#customFenwickArray").checked && !$("#fenwickArrayInput").value.trim()) {
    $("#fenwickArrayInput").value = "4, 7, 1, 9, 3, 6, 2, 8";
  }
});

$("#customKruskalEdges").addEventListener("change", () => {
  if ($("#customKruskalEdges").checked && !$("#kruskalEdgesInput").value.trim()) {
    $("#kruskalEdgesInput").value = "0,1,4\n0,2,7\n1,2,2\n1,3,6\n2,4,5\n3,4,1\n3,5,8\n4,6,3";
  }
});

$("#generate").addEventListener("click", generate);
$("#prev").addEventListener("click", () => move(-1));
$("#next").addEventListener("click", () => move(1));
$("#demoMode").addEventListener("click", () => startDemo("答辩演示"));
$("#stopDemo").addEventListener("click", stopDemo);
$("#exportPng").addEventListener("click", exportSnapshot);
$("#exportJson").addEventListener("click", exportJson);
$("#exportReport").addEventListener("click", exportReport);
$("#pasteSample").addEventListener("click", pasteSampleFromClipboard);
$("#saveCase").addEventListener("click", saveCurrentCase);
$("#clearCases").addEventListener("click", clearSavedCases);
document.addEventListener("keydown", handleHotkeys);
$("#play").addEventListener("click", () => {
  if (state.timer) {
    stop();
    return;
  }
  $("#play").textContent = "暂停";
  state.timer = setInterval(() => {
    if (!state.data || state.step >= state.data.steps.length - 1) {
      stop();
      return;
    }
    move(1);
  }, Number($("#speed").value));
});

function applyMeta() {
  const meta = getAlgoMeta(state.algo);
  const guide = getAlgoGuide(state.algo);
  $("#algoName").textContent = meta.name;
  $("#algoBadge").textContent = meta.badge;
  $("#algoTitle").textContent = meta.title;
  $("#algoDesc").textContent = meta.desc;
  $("#visualBadge").textContent = meta.visualBadge;
  $("#visualTitle").textContent = meta.visualTitle;
  $("#visualDesc").textContent = meta.visualDesc;
  $$("#metricGrid span").forEach((label, index) => {
    label.textContent = meta.metrics[index];
  });
  $("#legend").replaceChildren(
    ...meta.legend.map(([label, color]) => {
      const item = document.createElement("span");
      item.className = "legend-item";
      const swatch = document.createElement("span");
      swatch.className = "legend-swatch";
      swatch.style.background = color;
      item.append(swatch, document.createTextNode(label));
      return item;
    })
  );
  $("#complexityText").textContent = guide.complexity;
  $("#ideaText").textContent = guide.idea;
  $("#sceneTags").replaceChildren(
    ...guide.scenes.map((scene) => {
      const tag = document.createElement("span");
      tag.textContent = scene;
      return tag;
    })
  );
  renderPseudo();
  renderSourceCode();
  renderProblemCases();
  renderEdgeCases();
  renderProjectBrief();
  renderPresets();
}

function renderRoutes() {
  $("#routeList").replaceChildren(
    ...LEARNING_ROUTES.map((route) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = route.name;
      btn.title = route.algos.map((algo) => ALGO_META[algo].name).join(" -> ");
      btn.addEventListener("click", async () => {
        stopDemo();
        await switchAlgorithm(route.algos[0]);
        $("#message").textContent = `${route.name}：${btn.title}`;
      });
      return btn;
    })
  );
}

function renderPresets() {
  $("#presetList").replaceChildren(
    ...PRESET_LABELS.map(([key, label]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = label;
      btn.addEventListener("click", () => applyPreset(state.algo, key));
      return btn;
    })
  );
}

function renderPseudo() {
  const guide = getAlgoGuide(state.algo);
  const step = state.data?.steps?.[state.step] || null;
  const active = step ? activePseudoIndex(step) : 0;
  $("#pseudoStage").textContent = step ? `LINE ${active + 1}` : "TRACE";
  $("#pseudoCode").replaceChildren(
    ...guide.pseudo.map((line, index) => {
      const item = document.createElement("li");
      item.textContent = line;
      if (index === active) item.classList.add("active");
      return item;
    })
  );
}

function renderSourceCode() {
  const lines = getSourceLines(state.algo, state.codeLang);
  const step = state.data?.steps?.[state.step] || null;
  const active = step ? Math.min(activePseudoIndex(step), lines.length - 1) : 0;
  renderLanguageTabs();
  $("#sourceCode").replaceChildren(
    ...lines.map((line, index) => {
      const row = document.createElement("span");
      row.className = "code-line";
      if (index === active) row.classList.add("active");
      const no = document.createElement("em");
      no.textContent = String(index + 1).padStart(2, "0");
      const code = document.createElement("code");
      code.textContent = line;
      row.append(no, code);
      return row;
    })
  );
}

function getSourceLines(algo, lang) {
  if (isConceptAlgo(algo)) return getConceptSourceLines(algo, lang);
  return CODE_LIBRARY[lang]?.[algo] || CODE_LIBRARY.cpp[algo] || [];
}

function getConceptSourceLines(algo, lang) {
  const item = getConceptItem(algo);
  const guide = getAlgoGuide(algo);
  if (!item) return [];
  if (lang === "cpp") {
    return [
      `// ${item.name} - 概念级模板`,
      "void solve() {",
      "  read_input();",
      "  init_state();",
      ...guide.pseudo.slice(1, -1).map((line) => `  // ${line}`),
      "  output_answer();",
      "}",
    ];
  }
  if (lang === "javascript") {
    return [
      `function visualize${item.name.replace(/[^\w]/g, "")}() {`,
      "  const state = initState();",
      ...guide.pseudo.slice(1, -1).map((line) => `  // ${line}`),
      "  return state.answer;",
      "}",
    ];
  }
  return [
    `# ${item.name} - 概念级模板`,
    "def solve():",
    "    data = read_input()",
    "    state = init_state(data)",
    ...guide.pseudo.slice(1, -1).map((line) => `    # ${line}`),
    "    return state.answer",
  ];
}

function renderLanguageTabs() {
  $("#codeLangTabs").replaceChildren(
    ...CODE_LANGS.map(([key, label]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = label;
      btn.classList.toggle("active", state.codeLang === key);
      btn.addEventListener("click", () => {
        state.codeLang = key;
        localStorage.setItem(STORAGE_KEYS.codeLang, key);
        renderSourceCode();
        renderProblemCases();
      });
      return btn;
    })
  );
}

function renderProblemCases() {
  const cases = PROBLEM_LIBRARY[state.algo] || [];
  $("#problemDetail").replaceChildren();
  if (!cases.length) {
    const empty = document.createElement("article");
    empty.className = "problem-case";
    const title = document.createElement("div");
    title.className = "problem-case-head";
    title.innerHTML = "<strong>概念可视化条目</strong><span>可继续深化为题目级执行器</span>";
    const desc = document.createElement("p");
    desc.textContent = "该条目已支持分步概念可视化。若要做成 AC 题目闭环，可在此基础上补充专属样例解析和后端执行步骤。";
    empty.append(title, desc);
    $("#problemCases").replaceChildren(empty);
    return;
  }
  $("#problemCases").replaceChildren(
    ...cases.map((problem, index) => {
      const card = document.createElement("article");
      card.className = "problem-case";
      const head = document.createElement("div");
      head.className = "problem-case-head";
      head.innerHTML = `<strong>${problem.title}</strong><span>${problem.platform} · ${problem.difficulty}</span>`;
      const summary = document.createElement("p");
      summary.textContent = problem.summary;
      const actions = document.createElement("div");
      actions.className = "problem-actions";
      const load = document.createElement("button");
      load.type = "button";
      load.textContent = "载入样例";
      load.addEventListener("click", () => {
        applyPreset(state.algo, problem.preset || "simple");
        renderProblemDetail(problem);
        $("#message").textContent = `已载入题目样例：${problem.title}`;
      });
      const copySample = document.createElement("button");
      copySample.type = "button";
      copySample.textContent = "复制样例";
      copySample.addEventListener("click", () => copyProblemSample(problem));
      const runSample = document.createElement("button");
      runSample.type = "button";
      runSample.textContent = "粘贴运行";
      runSample.addEventListener("click", async () => runProblemSample(problem));
      const link = document.createElement("a");
      link.href = problem.url;
      link.target = "_blank";
      link.rel = "noreferrer";
      link.textContent = "原题";
      actions.append(load, copySample, runSample, link);
      card.append(head, summary, actions);
      if (index === 0) setTimeout(() => renderProblemDetail(problem), 0);
      return card;
    })
  );
}

function renderProblemDetail(problem) {
  const code = getProblemAcCode(problem, state.acLang);
  const formattedCode = formatAcCode(code);
  $("#problemDetail").replaceChildren();
  const title = document.createElement("div");
  title.className = "problem-detail-head";
  title.innerHTML = `<strong>${problem.title}</strong><a href="${problem.url}" target="_blank" rel="noreferrer">打开原题</a>`;
  const summary = document.createElement("p");
  summary.textContent = problem.summary;
  const sample = document.createElement("pre");
  sample.className = "problem-sample";
  sample.textContent = `可视化样例：${problem.sample}`;
  sample.title = "点击复制样例";
  sample.addEventListener("click", () => copyProblemSample(problem));
  const acHead = document.createElement("div");
  acHead.className = "ac-head";
  const acTitle = document.createElement("span");
  acTitle.textContent = state.acLang === "cpp" ? "AC 代码（C++）" : `参考代码（${getLangLabel(state.acLang)}）`;
  const langTabs = document.createElement("div");
  langTabs.className = "ac-lang-tabs";
  CODE_LANGS.forEach(([key, label]) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = label;
    btn.classList.toggle("active", state.acLang === key);
    btn.addEventListener("click", () => {
      state.acLang = key;
      renderProblemDetail(problem);
    });
    langTabs.appendChild(btn);
  });
  const copy = document.createElement("button");
  copy.type = "button";
  copy.textContent = "复制代码";
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(formattedCode);
      $("#message").textContent = `已复制 ${problem.title} 的 AC 代码。`;
    } catch (error) {
      $("#message").textContent = "复制失败，请手动选中代码复制。";
    }
  });
  acHead.append(acTitle, langTabs, copy);
  const ac = document.createElement("pre");
  ac.className = "ac-code";
  ac.textContent = formattedCode;
  $("#problemDetail").append(title, summary, sample, acHead, ac);
}

function getLangLabel(lang) {
  return CODE_LANGS.find(([key]) => key === lang)?.[1] || lang.toUpperCase();
}

function getProblemAcCode(problem, lang) {
  if (lang === "cpp") return problem.ac || "";
  const lines = getSourceLines(state.algo, lang);
  return lines.join("\n");
}

async function copyProblemSample(problem) {
  await copyText(problem.sample || "", `已复制样例：${problem.title}`, "复制样例失败，请手动选中样例文本。");
}

async function runProblemSample(problem) {
  const result = applyPastedSample(state.algo, problem.sample || "");
  if (!result.ok) {
    applyPreset(state.algo, problem.preset || "simple");
    renderProblemDetail(problem);
    $("#message").textContent = `样例解析失败，已载入预设：${problem.title}`;
    return;
  }
  renderProblemDetail(problem);
  $("#message").textContent = result.message;
  await generate();
}

function renderEdgeCases() {
  const cases = EDGE_CASE_LIBRARY[state.algo] || getConceptEdgeCases(state.algo);
  $("#edgeCases").replaceChildren(
    ...cases.map((item) => {
      const card = document.createElement("article");
      card.className = "edge-case";
      const title = document.createElement("strong");
      title.textContent = item.title;
      const desc = document.createElement("p");
      desc.textContent = item.desc;
      const actions = document.createElement("div");
      actions.className = "edge-actions";
      if (item.sample) {
        const copy = document.createElement("button");
        copy.type = "button";
        copy.textContent = "复制样例";
        copy.addEventListener("click", async () => {
          await copyText(item.sample, `已复制反例样例：${item.title}`, "复制反例失败，请手动选中样例文本。");
        });
        const run = document.createElement("button");
        run.type = "button";
        run.textContent = "运行样例";
        run.addEventListener("click", async () => {
          const result = applyPastedSample(state.algo, item.sample);
          if (!result.ok) {
            showInputError(result.message);
            return;
          }
          $("#message").textContent = result.message;
          await generate();
        });
        actions.append(copy, run);
      }
      if (item.preset) {
        const preset = document.createElement("button");
        preset.type = "button";
        preset.textContent = "载入反例";
        preset.addEventListener("click", () => applyPreset(state.algo, item.preset));
        actions.appendChild(preset);
      }
      card.append(title, desc, actions);
      return card;
    })
  );
}

function getConceptEdgeCases(algo) {
  const item = getConceptItem(algo);
  if (!item) return [];
  return [
    {
      title: "不变量检查",
      desc: `${item.name} 的关键在于每一步维护正确的不变量：${item.desc}`,
    },
    {
      title: "复杂度边界",
      desc: `当输入规模增大时，需要关注 ${inferConceptComplexity(item)}，并确认数据结构维护成本不会被隐藏。`,
    },
  ];
}

async function copyText(text, successMessage, failMessage) {
  try {
    await navigator.clipboard.writeText(text);
    $("#message").textContent = successMessage;
  } catch (error) {
    $("#message").textContent = failMessage;
  }
}

function renderProjectBrief() {
  const precise = Object.keys(ALGO_META).length;
  const concept = ALGORITHM_CATALOG.filter((item) => !item.algo).length;
  const catalogCount = ALGORITHM_CATALOG.length;
  const categories = new Set(ALGORITHM_CATALOG.map((item) => item.category)).size;
  const bullets = [
    `Flask + 原生 JavaScript 实现 ${precise} 个精确执行器，并接入 ${concept} 个概念级可视化条目。`,
    `内置 ${catalogCount} 个 OI Wiki 风格目录条目，覆盖 ${categories} 类算法知识。`,
    "集成 AI 题解生成与代码审查 API，支持开源 LLM 接入和规则兜底演示。",
    "支持自定义参数、剪贴板样例导入、题目链接、代码复制和运行报告导出。",
  ];
  $("#projectBrief").replaceChildren(
    ...bullets.map((text) => {
      const item = document.createElement("p");
      item.textContent = text;
      return item;
    })
  );
}

function formatAcCode(code) {
  const raw = code.trim();
  if (!raw) return "";
  if (raw.includes("\n") && raw.split("\n").length > 3) return raw;

  let result = "";
  let indent = 0;
  let parenDepth = 0;
  let stringQuote = "";
  let escapeNext = false;

  const appendIndent = () => {
    result += "  ".repeat(Math.max(0, indent));
  };
  const newline = () => {
    result = result.replace(/[ \t]+$/g, "");
    if (!result.endsWith("\n")) result += "\n";
    appendIndent();
  };

  for (let index = 0; index < raw.length; index += 1) {
    const ch = raw[index];
    const next = raw[index + 1] || "";

    if (stringQuote) {
      result += ch;
      if (escapeNext) {
        escapeNext = false;
      } else if (ch === "\\") {
        escapeNext = true;
      } else if (ch === stringQuote) {
        stringQuote = "";
      }
      continue;
    }

    if (ch === '"' || ch === "'") {
      stringQuote = ch;
      result += ch;
      continue;
    }

    if (ch === "(") parenDepth += 1;
    if (ch === ")") parenDepth = Math.max(0, parenDepth - 1);

    if (ch === "{") {
      result = result.replace(/[ \t]*$/g, " ");
      result += "{";
      indent += 1;
      newline();
      continue;
    }

    if (ch === "}") {
      indent = Math.max(0, indent - 1);
      result = result.replace(/[ \t\n]+$/g, "\n");
      appendIndent();
      result += "}";
      if (next === ";") {
        result += ";";
        index += 1;
      }
      newline();
      continue;
    }

    if (ch === ";" && parenDepth === 0) {
      result += ";";
      newline();
      continue;
    }

    if (ch === "#" && result.trim()) newline();
    result += ch;
  }

  return result
    .replace(/[ \t]+/g, " ")
    .replace(/#include /g, "#include ")
    .replace(/\b(public|private|protected): ?/g, "$1:\n  ")
    .replace(/\n\s*\n+/g, "\n")
    .trim();
}

function renderDashboard() {
  const implemented = ALGORITHM_CATALOG.length;
  const categories = new Set(ALGORITHM_CATALOG.map((item) => item.category)).size;
  $("#dashImplemented").textContent = implemented;
  $("#dashCatalog").textContent = ALGORITHM_CATALOG.length;
  $("#dashCategories").textContent = categories;
  $("#dashNext").textContent = LEARNING_ROUTES[1].algos.map((algo) => ALGO_META[algo].name).join(" -> ");
}

function getShortcutAlgos() {
  const raw = localStorage.getItem(STORAGE_KEYS.shortcuts);
  if (raw === null) return SHORTCUT_DEFAULTS.slice();

  try {
    const value = JSON.parse(raw);
    if (!Array.isArray(value)) return SHORTCUT_DEFAULTS.slice();
    return [...new Set(value.filter((algo) => isSupportedAlgo(algo)))];
  } catch (error) {
    return SHORTCUT_DEFAULTS.slice();
  }
}

function setShortcutAlgos(algos) {
  const clean = [...new Set(algos.filter((algo) => isSupportedAlgo(algo)))];
  localStorage.setItem(STORAGE_KEYS.shortcuts, JSON.stringify(clean));
  renderShortcutTabs();
}

function renderShortcutTabs() {
  const shortcuts = getShortcutAlgos();
  if (!shortcuts.length) {
    const empty = document.createElement("div");
    empty.className = "shortcut-empty";
    const title = document.createElement("strong");
    title.textContent = "控制台为空";
    const desc = document.createElement("p");
    desc.textContent = "可从 OI Wiki 目录挑选算法加入，也可以一键恢复默认推荐组合。";
    const actions = document.createElement("div");
    actions.className = "shortcut-empty-actions";
    const catalog = document.createElement("button");
    catalog.type = "button";
    catalog.textContent = "打开目录";
    catalog.addEventListener("click", () => {
      $("#catalogModal").classList.remove("hidden");
      renderCatalog();
    });
    const restore = document.createElement("button");
    restore.type = "button";
    restore.textContent = "恢复默认";
    restore.addEventListener("click", () => {
      setShortcutAlgos(SHORTCUT_DEFAULTS);
      $("#message").textContent = "已恢复默认控制台算法。";
    });
    actions.append(catalog, restore);
    empty.append(title, desc, actions);
    $("#shortcutTabs").replaceChildren(empty);
    return;
  }

  $("#shortcutTabs").replaceChildren(
    ...shortcuts.map((algo) => {
      const meta = getAlgoMeta(algo);
      const btn = document.createElement("button");
      btn.className = "tab";
      btn.type = "button";
      btn.dataset.algo = algo;
      btn.classList.toggle("active", algo === state.algo);
      const short = document.createElement("span");
      short.textContent = tabShortName(algo);
      const small = document.createElement("small");
      small.textContent = meta.name.replace(/\s.+$/, "").slice(0, 4);
      const remove = document.createElement("i");
      remove.className = "tab-remove";
      remove.textContent = "×";
      remove.title = "从控制台删除";
      remove.addEventListener("click", (event) => {
        event.stopPropagation();
        removeShortcut(algo);
      });
      btn.append(short, small, remove);
      btn.addEventListener("click", () => switchAlgorithm(algo));
      return btn;
    })
  );
}

function tabShortName(algo) {
  if (isConceptAlgo(algo)) {
    const item = getConceptItem(algo);
    return item ? item.name.slice(0, 4) : "概念";
  }
  const names = {
    astar: "A*",
    knapsack: "DP",
    union: "DSU",
    dijkstra: "SP",
    topo: "DAG",
    kmp: "KMP",
    quick: "QS",
    bfs: "BFS",
    dfs: "DFS",
    binary: "BS",
    merge: "MS",
    trie: "Trie",
    fenwick: "BIT",
    kruskal: "MST",
    sieve: "Prime",
  };
  return names[algo] || ALGO_META[algo].name.slice(0, 4);
}

function addShortcut(algo) {
  const shortcuts = getShortcutAlgos();
  if (!shortcuts.includes(algo)) shortcuts.push(algo);
  setShortcutAlgos(shortcuts);
  $("#message").textContent = `已添加到控制台：${getAlgoMeta(algo).name}`;
}

function removeShortcut(algo) {
  const shortcuts = getShortcutAlgos().filter((item) => item !== algo);
  setShortcutAlgos(shortcuts);
  if (state.algo === algo && shortcuts.length) switchAlgorithm(shortcuts[0]);
  $("#message").textContent = shortcuts.length
    ? `已从控制台删除：${getAlgoMeta(algo).name}`
    : "控制台已清空，可从目录重新添加算法。";
}

function renderComplexityTable() {
  $("#complexityBody").replaceChildren(
    ...Object.entries(ALGO_META).map(([algo, meta]) => {
      const guide = ALGO_GUIDE[algo];
      const category = ALGORITHM_CATALOG.find((item) => item.algo === algo)?.category || meta.badge;
      const tr = document.createElement("tr");
      [meta.name, category, guide.complexity, guide.scenes.join(" / ")].forEach((value) => {
        const td = document.createElement("td");
        td.textContent = value;
        tr.appendChild(td);
      });
      tr.addEventListener("click", () => {
        switchAlgorithm(algo);
        $("#complexityModal").classList.add("hidden");
      });
      return tr;
    })
  );
}

function applyInitialTheme() {
  const saved = localStorage.getItem(STORAGE_KEYS.theme) || "light";
  document.body.dataset.theme = saved;
  $("#themeToggle").textContent = saved === "dark" ? "浅色模式" : "深色模式";
}

function toggleTheme() {
  const next = document.body.dataset.theme === "dark" ? "light" : "dark";
  document.body.dataset.theme = next;
  localStorage.setItem(STORAGE_KEYS.theme, next);
  $("#themeToggle").textContent = next === "dark" ? "浅色模式" : "深色模式";
}

function applyInitialCodeLang() {
  const saved = localStorage.getItem(STORAGE_KEYS.codeLang);
  state.codeLang = CODE_LIBRARY[saved] ? saved : "cpp";
}

function handleHotkeys(event) {
  const target = event.target;
  const typing = target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
  if (event.key === "Escape") {
    $("#catalogModal").classList.add("hidden");
    $("#complexityModal").classList.add("hidden");
    $("#assistantModal").classList.add("hidden");
    return;
  }
  if (typing) return;
  if (event.key === " " || event.code === "Space") {
    event.preventDefault();
    $("#play").click();
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    move(-1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    move(1);
  } else if (event.key.toLowerCase() === "r") {
    generate();
  } else if (event.key.toLowerCase() === "d") {
    startDemo("答辩演示");
  }
}

async function openAssistant() {
  $("#assistantModal").classList.remove("hidden");
  try {
    const status = await fetchJson("/api/assistant/status");
    $("#assistantMode").textContent = `${status.label}。${status.detail}`;
  } catch (error) {
    $("#assistantMode").textContent = "AI 助手状态读取失败，请确认后端服务正在运行。";
  }
}

async function solveWithAssistant() {
  const problem = $("#problemInput").value.trim();
  if (!problem) {
    $("#solveOutput").textContent = "请先输入题目描述，或点击“载入示例”。";
    return;
  }
  await runAssistantAction({
    button: "#solveProblem",
    output: "#solveOutput",
    loading: "正在生成题解、复杂度分析和 C++/Python 代码...",
    url: "/api/assistant/solve",
    payload: {
      problem,
      difficulty: $("#solveDifficulty").value,
      problemType: $("#solveType").value,
    },
  });
}

async function reviewWithAssistant() {
  const code = $("#codeInput").value.trim();
  if (!code) {
    $("#reviewOutput").textContent = "请先输入代码，或点击“载入示例”。";
    return;
  }
  await runAssistantAction({
    button: "#reviewCode",
    output: "#reviewOutput",
    loading: "正在检查潜在 bug、边界条件和复杂度问题...",
    url: "/api/assistant/review",
    payload: {
      code,
      language: $("#reviewLanguage").value,
    },
  });
}

async function classifyWithAssistant() {
  const problem = $("#problemInput").value.trim();
  if (!problem) {
    $("#classifyOutput").textContent = "请先输入题目描述。";
    return;
  }
  const btn = $("#classifyProblem");
  btn.disabled = true;
  $("#classifyOutput").textContent = "正在识别题型和关键词...";
  try {
    const data = await fetchJson("/api/assistant/classify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ problem, problemType: $("#solveType").value }),
    });
    const scores = Object.entries(data.scores || {})
      .map(([key, value]) => `${key}: ${value}`)
      .join("\n");
    $("#classifyOutput").textContent = [
      `题型：${data.type}`,
      `置信度：${data.confidence}`,
      `命中特征：${(data.signals || []).join("、") || "无"}`,
      "",
      "类型得分：",
      scores || "无",
    ].join("\n");
  } catch (error) {
    $("#classifyOutput").textContent = `识别失败：${error.message}`;
  } finally {
    btn.disabled = false;
  }
}

async function compareWithAssistant() {
  const problem = $("#problemInput").value.trim();
  if (!problem) {
    $("#classifyOutput").textContent = "请先输入题目描述。";
    return;
  }
  await runAssistantAction({
    button: "#compareSolution",
    output: "#classifyOutput",
    loading: "正在对比基础模板、RAG 增强和模型可用状态...",
    url: "/api/assistant/compare",
    payload: {
      problem,
      difficulty: $("#solveDifficulty").value,
      problemType: $("#solveType").value,
    },
  });
}

function copyGeneratedCodeToReview() {
  const text = $("#solveOutput").textContent || "";
  const pythonMatch = text.match(/```python\s*([\s\S]*?)```/i);
  const cppMatch = text.match(/```cpp\s*([\s\S]*?)```/i);
  const match = pythonMatch || cppMatch;
  if (!match) {
    $("#classifyOutput").textContent = "当前题解里没有识别到代码块，请先生成题解。";
    return;
  }
  $("#codeInput").value = match[1].trim();
  $("#reviewLanguage").value = pythonMatch ? "Python" : "C++";
  $("#classifyOutput").textContent = `已粘贴 ${pythonMatch ? "Python" : "C++"} 参考代码到检查区。`;
}

async function testPythonWithAssistant() {
  const code = $("#codeInput").value.trim();
  if (!code) {
    $("#testOutput").textContent = "请先输入或粘贴 Python 代码。";
    return;
  }
  if ($("#reviewLanguage").value !== "Python") {
    $("#testOutput").textContent = "样例运行目前只支持 Python。请切换语言或粘贴 Python 代码。";
    return;
  }
  await runAssistantAction({
    button: "#testPython",
    output: "#testOutput",
    loading: "正在限时运行 Python 样例...",
    url: "/api/assistant/test-python",
    payload: {
      code,
      stdin: $("#testInput").value,
      timeout: 2,
    },
  });
}

function clearAssistantOutputs() {
  $("#solveOutput").textContent = "等待输入题目描述。";
  $("#classifyOutput").textContent = "题型识别、RAG 命中和模板对比会显示在这里。";
  $("#reviewOutput").textContent = "等待输入代码。";
  $("#testOutput").textContent = "可运行 Python 样例，检查 stdout、stderr 和超时。";
}

async function runAssistantAction({ button, output, loading, url, payload }) {
  const btn = $(button);
  btn.disabled = true;
  $(output).textContent = loading;
  try {
    const data = await fetchJson(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    $(output).textContent = data.content || "没有生成内容。";
    if (data.classification) {
      $("#solveType").value = data.classification.type || $("#solveType").value;
    }
    if (data.mode === "lora") {
      $("#assistantMode").textContent = "本次输出由本地开源模型 + LoRA Adapter 生成。";
    } else if (data.mode === "local-llm") {
      $("#assistantMode").textContent = "本次输出由本地开源模型生成。";
    } else {
      $("#assistantMode").textContent = "本次输出由规则/RAG 兜底模式生成，可配置 CODE_ASSISTANT_MODEL 与 CODE_ASSISTANT_LORA 深度优化。";
    }
  } catch (error) {
    $(output).textContent = `请求失败：${error.message}`;
  } finally {
    btn.disabled = false;
  }
}

async function fetchJson(url, options = {}) {
  const res = await fetch(url, options);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

function activePseudoIndex(step) {
  if (isConceptAlgo(state.algo)) return Math.min(step.phaseIndex ?? 0, getAlgoGuide(state.algo).pseudo.length - 1);
  const message = step.message || "";
  if (state.algo === "astar") {
    if (step.type === "done") return 2;
    if (message.includes("访问节点")) return 1;
    if (message.includes("搜索结束")) return 3;
    return 4;
  }
  if (state.algo === "knapsack") {
    if (step.capacity === 0) return 1;
    if (message.includes("不放入")) return 3;
    if (message.includes("放入")) return 4;
    return 5;
  }
  if (state.algo === "union") {
    if (!step.pair) return 0;
    if (message.includes("已经属于")) return 2;
    if (message.includes("合并")) return 3;
    return 4;
  }
  if (state.algo === "dijkstra") {
    if (step.current === null) return 0;
    if (!step.edge) return 1;
    return 4;
  }
  if (state.algo === "topo") {
    if (step.current === null && !step.order.length) return 0;
    if (!step.edge) return 2;
    return 3;
  }
  if (state.algo === "kmp") {
    if (step.phase === "prefix") return 0;
    if (message.includes("失配")) return 2;
    if (message.includes("找到")) return 4;
    return 1;
  }
  if (state.algo === "quick") {
    if (message.includes("选择")) return 0;
    if (message.includes("比较")) return 1;
    if (message.includes("交换")) return 2;
    if (message.includes("归位")) return 3;
    return 4;
  }
  if (state.algo === "bfs") {
    if (step.current === null) return 0;
    if (!step.edge) return 1;
    if (message.includes("发现")) return 3;
    return 2;
  }
  if (state.algo === "dfs") {
    if (step.current === null) return 0;
    if (message.includes("跳过")) return 2;
    if (step.edge) return 4;
    return 3;
  }
  if (state.algo === "binary") {
    if (step.mid === null) return 0;
    if (step.found !== null) return 5;
    if (message.includes("更大")) return 3;
    if (message.includes("更小")) return 4;
    return 2;
  }
  if (state.algo === "merge") {
    if (message.includes("拆分")) return 0;
    if (message.includes("比较")) return 3;
    if (message.includes("写入") || message.includes("复制")) return 4;
    return 1;
  }
  if (state.algo === "trie") {
    if (message.includes("初始化")) return 0;
    if (message.includes("创建")) return 2;
    if (message.includes("转移")) return 3;
    if (message.includes("标记")) return 4;
    return 5;
  }
  if (state.algo === "fenwick") {
    if (message.includes("初始化")) return 0;
    if (step.phase === "build" && step.index !== null) return 2;
    if (step.phase === "query" && step.index !== null) return 4;
    return 5;
  }
  if (state.algo === "kruskal") {
    if (!step.currentEdge) return 0;
    if (message.includes("跳过")) return 4;
    return 3;
  }
  if (state.algo === "sieve") {
    if (message.includes("初始化")) return 0;
    if (message.includes("发现")) return 2;
    if (message.includes("标记")) return 3;
    return 4;
  }
  return 0;
}

function renderCatalog() {
  const categories = ["全部", ...new Set(ALGORITHM_CATALOG.map((item) => item.category))];
  const statusFilters = [
    ["全部", "全部"],
    ["done", "精确执行器"],
    ["concept", "概念可视化"],
  ];
  const makeFilterButton = (label, active, onClick, className = "") => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = label;
    btn.className = className;
    btn.classList.toggle("active", active);
    btn.addEventListener("click", onClick);
    return btn;
  };
  const statusGroup = document.createElement("div");
  statusGroup.className = "catalog-filter-group";
  statusFilters.forEach(([key, label]) => {
    statusGroup.appendChild(makeFilterButton(label, key === state.catalogStatus, () => {
      state.catalogStatus = key;
      renderCatalog();
    }, "status-filter"));
  });
  const categoryGroup = document.createElement("div");
  categoryGroup.className = "catalog-filter-group";
  categories.forEach((category) => {
    categoryGroup.appendChild(makeFilterButton(category, category === state.catalogCategory, () => {
      state.catalogCategory = category;
      renderCatalog();
    }));
  });
  $("#catalogFilters").replaceChildren(
    statusGroup,
    categoryGroup
  );

  const keyword = $("#catalogSearch").value.trim().toLowerCase();
  const visible = ALGORITHM_CATALOG.filter((item) => {
    const categoryOk = state.catalogCategory === "全部" || item.category === state.catalogCategory;
    const statusOk = state.catalogStatus === "全部"
      || (state.catalogStatus === "done" && item.algo)
      || (state.catalogStatus === "concept" && !item.algo);
    const keywordOk = !keyword || `${item.category} ${item.name} ${item.desc}`.toLowerCase().includes(keyword);
    return categoryOk && statusOk && keywordOk;
  });

  if (!visible.length) {
    const empty = document.createElement("div");
    empty.className = "catalog-empty";
    empty.textContent = "没有找到匹配的算法。";
    $("#catalogGrid").replaceChildren(empty);
    return;
  }

  $("#catalogGrid").replaceChildren(...visible.map(renderCatalogCard));
}

function renderCatalogCard(item) {
  const card = document.createElement("article");
  card.className = "catalog-card";
  const meta = document.createElement("div");
  meta.className = "catalog-meta";
  const category = document.createElement("span");
  category.className = "catalog-category";
  category.textContent = item.category;
  const status = document.createElement("span");
  status.className = `catalog-status ${item.algo ? "done" : "concept"}`;
  status.textContent = item.algo ? "精确执行器" : "概念可视化";
  meta.append(category, status);
  const title = document.createElement("h3");
  title.textContent = item.name;
  const desc = document.createElement("p");
  desc.textContent = item.desc;
  card.append(meta, title, desc);
  const algo = item.algo || conceptIdForItem(item);
  const actions = document.createElement("div");
  actions.className = "catalog-actions";
  const open = document.createElement("button");
  open.type = "button";
  open.textContent = item.algo ? "打开可视化" : "打开概念图";
  open.addEventListener("click", () => {
    switchAlgorithm(algo);
    $("#catalogModal").classList.add("hidden");
  });
  const add = document.createElement("button");
  add.type = "button";
  add.textContent = getShortcutAlgos().includes(algo) ? "已在控制台" : "添加到控制台";
  add.disabled = getShortcutAlgos().includes(algo);
  add.addEventListener("click", () => {
    addShortcut(algo);
    renderCatalog();
  });
  actions.append(open, add);
  card.appendChild(actions);
  return card;
}

function switchAlgorithm(algo) {
  if (!isSupportedAlgo(algo)) return;
  state.algo = algo;
  $$(".tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.algo === algo));
  renderShortcutTabs();
  $$("[data-panel]").forEach((panel) => panel.classList.toggle("hidden", panel.dataset.panel !== algo));
  Object.keys(ALGO_META).forEach((name) => {
    const view = $(`#${name}View`);
    if (view) view.classList.toggle("hidden", name !== algo);
  });
  $("#conceptView").classList.toggle("hidden", !isConceptAlgo(algo));
  applyMeta();
  stop();
  if (isConceptAlgo(algo)) return generate();
  if (state.algo === "astar" && $("#customMap").checked) {
    ensureCustomAstar();
    renderCustomAstarEditor();
    return;
  }
  return generate();
}

function stop() {
  if (state.timer) {
    clearInterval(state.timer);
    state.timer = null;
  }
  $("#play").textContent = "播放";
  updateButtonState();
}

function stopDemo() {
  if (state.demoTimer) {
    clearInterval(state.demoTimer);
    state.demoTimer = null;
  }
  state.demoRoute = [];
  state.demoIndex = 0;
  $("#demoMode").disabled = false;
  $("#stopDemo").disabled = true;
  if ($("#status").textContent === "演示中") $("#status").textContent = "就绪";
}

async function startDemo(routeName = "答辩演示") {
  const route = LEARNING_ROUTES.find((item) => item.name === routeName) || LEARNING_ROUTES[0];
  stopDemo();
  stop();
  state.demoRoute = route.algos;
  state.demoIndex = 0;
  $("#demoMode").disabled = true;
  $("#stopDemo").disabled = false;
  $("#status").textContent = "演示中";
  await runDemoStep();
}

async function runDemoStep() {
  if (!state.demoRoute.length) return;
  const algo = state.demoRoute[state.demoIndex];
  await switchAlgorithm(algo);
  $("#status").textContent = "演示中";
  $("#message").textContent = `演示模式：${state.demoIndex + 1}/${state.demoRoute.length} ${ALGO_META[algo].name}`;
  const interval = Math.max(120, Math.min(520, Number($("#speed").value)));
  state.demoTimer = setInterval(async () => {
    if (!state.data) return;
    if (state.step < state.data.steps.length - 1) {
      move(1);
      return;
    }
    clearInterval(state.demoTimer);
    state.demoTimer = null;
    state.demoIndex += 1;
    if (state.demoIndex >= state.demoRoute.length) {
      $("#message").textContent = "答辩演示路线播放完成。";
      stopDemo();
      return;
    }
    await runDemoStep();
  }, interval);
}

function applyPreset(algo, preset) {
  stopDemo();
  if (algo === "astar") applyAstarPreset(preset);
  if (algo === "knapsack") applyKnapsackPreset(preset);
  if (algo === "union") applyUnionPreset(preset);
  if (algo === "dijkstra") applyDijkstraPreset(preset);
  if (algo === "topo") applyTopoPreset(preset);
  if (algo === "kmp") applyKmpPreset(preset);
  if (algo === "quick") applyArrayPreset("#customArray", "#arrayInput", "#sortCount", preset, ["6, 3, 9, 1, 5", "5, 4, 3, 2, 1", "42, 17, 8, 99, 23, 61, 5, 37, 74, 12"]);
  if (algo === "bfs") applyGraphPreset("#customBfsEdges", "#bfsEdgesInput", "#bfsNodes", "#bfsStart", preset);
  if (algo === "dfs") applyGraphPreset("#customDfsEdges", "#dfsEdgesInput", "#dfsNodes", "#dfsStart", preset);
  if (algo === "binary") applyBinaryPreset(preset);
  if (algo === "merge") applyArrayPreset("#customMergeArray", "#mergeArrayInput", "#mergeCount", preset, ["5, 2, 9, 1, 3", "2, 2, 2, 1, 1", "38, 12, 91, 7, 44, 26, 63, 5, 72, 18"]);
  if (algo === "trie") applyTriePreset(preset);
  if (algo === "fenwick") applyFenwickPreset(preset);
  if (algo === "kruskal") applyKruskalPreset(preset);
  if (algo === "sieve") applySievePreset(preset);
  generate();
}

function setRangeValue(selector, value) {
  const input = $(selector);
  input.value = String(value);
  input.dispatchEvent(new Event("input"));
}

function setCheckbox(selector, checked) {
  const input = $(selector);
  input.checked = checked;
  input.dispatchEvent(new Event("change"));
}

function applyAstarPreset(preset) {
  setCheckbox("#customMap", false);
  if (preset === "simple") {
    setRangeValue("#gridSize", 10);
    setRangeValue("#wallRatio", 10);
  } else if (preset === "edge") {
    setRangeValue("#gridSize", 12);
    setRangeValue("#wallRatio", 34);
  } else {
    setRangeValue("#gridSize", 18);
    setRangeValue("#wallRatio", 26);
  }
}

function applyKnapsackPreset(preset) {
  setCheckbox("#customItems", true);
  if (preset === "simple") {
    setRangeValue("#capacity", 8);
    $("#itemsInput").value = "A,2,6\nB,3,10\nC,4,12";
  } else if (preset === "edge") {
    setRangeValue("#capacity", 5);
    $("#itemsInput").value = "轻物,1,1\n刚好,5,10\n超值,4,9";
  } else {
    setRangeValue("#capacity", 16);
    $("#itemsInput").value = "相机,3,12\n电脑,5,20\n水杯,2,6\n书,4,10\n耳机,1,5\n硬盘,6,18";
  }
}

function applyUnionPreset(preset) {
  setCheckbox("#customEdges", true);
  if (preset === "simple") {
    setRangeValue("#nodeCount", 6);
    $("#edgesInput").value = "0,1\n1,2\n3,4";
  } else if (preset === "edge") {
    setRangeValue("#nodeCount", 6);
    $("#edgesInput").value = "0,1\n1,2\n2,0\n3,4\n4,5\n5,3";
  } else {
    setRangeValue("#nodeCount", 10);
    $("#edgesInput").value = "0,1\n1,2\n2,3\n4,5\n5,6\n6,7\n3,7\n8,9\n0,9";
  }
}

function applyDijkstraPreset(preset) {
  setCheckbox("#customWeightedEdges", true);
  if (preset === "simple") {
    setRangeValue("#dijkstraNodes", 5);
    setRangeValue("#sourceNode", 0);
    setRangeValue("#targetNode", 4);
    $("#weightedEdgesInput").value = "0,1,2\n1,4,3\n0,2,9\n2,4,4";
  } else if (preset === "edge") {
    setRangeValue("#dijkstraNodes", 6);
    setRangeValue("#sourceNode", 0);
    setRangeValue("#targetNode", 5);
    $("#weightedEdgesInput").value = "0,1,10\n0,2,1\n2,1,2\n1,3,1\n3,5,2\n2,4,8\n4,5,1";
  } else {
    setRangeValue("#dijkstraNodes", 9);
    setRangeValue("#sourceNode", 0);
    setRangeValue("#targetNode", 8);
    $("#weightedEdgesInput").value = "0,1,4\n0,2,8\n1,3,5\n1,4,7\n2,4,2\n2,5,9\n3,6,6\n4,6,3\n4,7,4\n5,7,1\n6,8,2\n7,8,5";
  }
}

function applyTopoPreset(preset) {
  setCheckbox("#customTopoEdges", true);
  if (preset === "simple") {
    setRangeValue("#topoNodes", 5);
    $("#topoEdgesInput").value = "0,2\n1,2\n2,3\n3,4";
  } else if (preset === "edge") {
    setRangeValue("#topoNodes", 5);
    $("#topoEdgesInput").value = "0,1\n1,2\n2,0\n3,4";
  } else {
    setRangeValue("#topoNodes", 9);
    $("#topoEdgesInput").value = "0,3\n1,3\n1,4\n2,4\n3,5\n4,5\n5,6\n5,7\n6,8\n7,8";
  }
}

function applyKmpPreset(preset) {
  if (preset === "simple") {
    $("#kmpText").value = "ababcabcabababd";
    $("#kmpPattern").value = "ababd";
  } else if (preset === "edge") {
    $("#kmpText").value = "aaaaaaaaab";
    $("#kmpPattern").value = "aaaab";
  } else {
    $("#kmpText").value = "abcxabcdabxabcdabcdabcy";
    $("#kmpPattern").value = "abcdabcy";
  }
}

function applyArrayPreset(checkSelector, inputSelector, countSelector, preset, values) {
  setCheckbox(checkSelector, true);
  $(inputSelector).value = preset === "simple" ? values[0] : preset === "edge" ? values[1] : values[2];
  setRangeValue(countSelector, $(inputSelector).value.split(/[,，\s]+/).filter(Boolean).length);
}

function applyGraphPreset(checkSelector, inputSelector, countSelector, startSelector, preset) {
  setCheckbox(checkSelector, true);
  if (preset === "simple") {
    setRangeValue(countSelector, 6);
    setRangeValue(startSelector, 0);
    $(inputSelector).value = "0,1\n0,2\n1,3\n2,4\n4,5";
  } else if (preset === "edge") {
    setRangeValue(countSelector, 7);
    setRangeValue(startSelector, 0);
    $(inputSelector).value = "0,1\n1,2\n2,0\n3,4\n4,5";
  } else {
    setRangeValue(countSelector, 10);
    setRangeValue(startSelector, 0);
    $(inputSelector).value = "0,1\n0,2\n1,3\n1,4\n2,5\n2,6\n3,7\n4,7\n5,8\n6,9\n8,9";
  }
}

function applyBinaryPreset(preset) {
  setCheckbox("#customBinaryArray", true);
  if (preset === "simple") {
    $("#binaryArrayInput").value = "3, 8, 13, 21, 34, 42, 55";
    $("#binaryTarget").value = "42";
  } else if (preset === "edge") {
    $("#binaryArrayInput").value = "1, 3, 5, 7, 9, 11";
    $("#binaryTarget").value = "2";
  } else {
    $("#binaryArrayInput").value = "2, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377";
    $("#binaryTarget").value = "233";
  }
}

function applyTriePreset(preset) {
  if (preset === "simple") {
    $("#trieWords").value = "algo\nall\nalso";
    $("#trieQuery").value = "also";
  } else if (preset === "edge") {
    $("#trieWords").value = "app\napple\napply";
    $("#trieQuery").value = "appl";
  } else {
    $("#trieWords").value = "algorithm\nalgebra\nalias\nbinary\nbind\nbit\ntrie\ntrial\ntrigger";
    $("#trieQuery").value = "binary";
  }
}

function applyFenwickPreset(preset) {
  setCheckbox("#customFenwickArray", true);
  if (preset === "simple") {
    $("#fenwickArrayInput").value = "4, 7, 1, 9";
    setRangeValue("#fenwickPrefix", 3);
  } else if (preset === "edge") {
    $("#fenwickArrayInput").value = "1, 1, 1, 1, 1";
    setRangeValue("#fenwickPrefix", 5);
  } else {
    $("#fenwickArrayInput").value = "4, 7, 1, 9, 3, 6, 2, 8, 5, 10, 12, 11";
    setRangeValue("#fenwickPrefix", 9);
  }
}

function applyKruskalPreset(preset) {
  setCheckbox("#customKruskalEdges", true);
  if (preset === "simple") {
    setRangeValue("#kruskalNodes", 4);
    $("#kruskalEdgesInput").value = "0,1,1\n1,2,2\n2,3,3\n0,3,10";
  } else if (preset === "edge") {
    setRangeValue("#kruskalNodes", 5);
    $("#kruskalEdgesInput").value = "0,1,1\n1,2,1\n2,0,1\n2,3,2\n3,4,2\n1,4,8";
  } else {
    setRangeValue("#kruskalNodes", 8);
    $("#kruskalEdgesInput").value = "0,1,4\n0,2,7\n1,2,2\n1,3,6\n2,4,5\n3,4,1\n3,5,8\n4,6,3\n5,6,2\n5,7,9\n6,7,4";
  }
}

function applySievePreset(preset) {
  setRangeValue("#sieveN", preset === "simple" ? 30 : preset === "edge" ? 49 : 100);
}

async function generate() {
  stop();
  $("#status").textContent = "运行中";
  $("#message").textContent = "正在生成算法步骤...";
  if (isConceptAlgo(state.algo)) {
    state.data = buildConceptData(state.algo);
    state.step = 0;
    $("#status").textContent = "就绪";
    render();
    return;
  }
  const seed = Number($("#seed").value);
  let url = "/api/astar";
  let payload = { seed };

  if (state.algo === "astar") {
    payload = {
      seed,
      size: Number($("#gridSize").value),
      obstacleRatio: Number($("#wallRatio").value) / 100,
    };
    if ($("#customMap").checked) {
      ensureCustomAstar();
      payload.start = customAstar.start;
      payload.goal = customAstar.goal;
      payload.walls = [...customAstar.walls].map((key) => key.split(",").map(Number));
    }
  } else if (state.algo === "knapsack") {
    url = "/api/knapsack";
    payload = {
      seed,
      count: Number($("#itemCount").value),
      capacity: Number($("#capacity").value),
    };
    if ($("#customItems").checked) {
      const items = parseItems($("#itemsInput").value);
      if (!items.length) {
        showInputError("请至少填写一个有效物品，例如：2,6");
        return;
      }
      payload.items = items;
    }
  } else if (state.algo === "union") {
    url = "/api/union-find";
    payload = {
      seed,
      nodes: Number($("#nodeCount").value),
    };
    if ($("#customEdges").checked) {
      const pairs = parseEdges($("#edgesInput").value);
      if (!pairs.length) {
        showInputError("请至少填写一条有效边，例如：0,1");
        return;
      }
      payload.pairs = pairs;
    }
  } else if (state.algo === "dijkstra") {
    url = "/api/dijkstra";
    payload = {
      seed,
      nodes: Number($("#dijkstraNodes").value),
      source: Number($("#sourceNode").value),
      target: Number($("#targetNode").value),
    };
    if ($("#customWeightedEdges").checked) {
      const edges = parseWeightedEdges($("#weightedEdgesInput").value);
      if (!edges.length) {
        showInputError("请至少填写一条有效带权边，例如：0,1,4");
        return;
      }
      payload.edges = edges;
    }
  } else if (state.algo === "topo") {
    url = "/api/toposort";
    payload = {
      seed,
      nodes: Number($("#topoNodes").value),
    };
    if ($("#customTopoEdges").checked) {
      const edges = parseEdges($("#topoEdgesInput").value);
      if (!edges.length) {
        showInputError("请至少填写一条有效有向边，例如：0,2");
        return;
      }
      payload.edges = edges;
    }
  } else if (state.algo === "kmp") {
    url = "/api/kmp";
    payload = {
      text: $("#kmpText").value,
      pattern: $("#kmpPattern").value,
    };
  } else if (state.algo === "quick") {
    url = "/api/quicksort";
    payload = {
      seed,
      count: Number($("#sortCount").value),
    };
    if ($("#customArray").checked) {
      const array = parseArray($("#arrayInput").value);
      if (array.length < 2) {
        showInputError("请至少填写两个有效整数，例如：42,17,8");
        return;
      }
      payload.array = array;
    }
  } else if (state.algo === "bfs") {
    url = "/api/bfs";
    payload = {
      seed,
      nodes: Number($("#bfsNodes").value),
      start: Number($("#bfsStart").value),
    };
    if ($("#customBfsEdges").checked) {
      const edges = parseEdges($("#bfsEdgesInput").value);
      if (!edges.length) {
        showInputError("请至少填写一条有效无向边，例如：0,1");
        return;
      }
      payload.edges = edges;
    }
  } else if (state.algo === "dfs") {
    url = "/api/dfs";
    payload = {
      seed,
      nodes: Number($("#dfsNodes").value),
      start: Number($("#dfsStart").value),
    };
    if ($("#customDfsEdges").checked) {
      const edges = parseEdges($("#dfsEdgesInput").value);
      if (!edges.length) {
        showInputError("请至少填写一条有效无向边，例如：0,1");
        return;
      }
      payload.edges = edges;
    }
  } else if (state.algo === "binary") {
    url = "/api/binary-search";
    payload = {
      seed,
      count: Number($("#binaryCount").value),
      target: Number($("#binaryTarget").value),
    };
    if ($("#customBinaryArray").checked) {
      const array = parseArray($("#binaryArrayInput").value);
      if (array.length < 2) {
        showInputError("请至少填写两个有效整数，例如：3,8,13");
        return;
      }
      payload.array = array;
    }
  } else if (state.algo === "merge") {
    url = "/api/merge-sort";
    payload = {
      seed,
      count: Number($("#mergeCount").value),
    };
    if ($("#customMergeArray").checked) {
      const array = parseArray($("#mergeArrayInput").value);
      if (array.length < 2) {
        showInputError("请至少填写两个有效整数，例如：38,12,91");
        return;
      }
      payload.array = array;
    }
  } else if (state.algo === "trie") {
    url = "/api/trie";
    payload = {
      words: $("#trieWords").value.split(/\n+/).map((line) => line.trim()).filter(Boolean),
      query: $("#trieQuery").value,
    };
  } else if (state.algo === "fenwick") {
    url = "/api/fenwick";
    payload = {
      seed,
      count: Number($("#fenwickCount").value),
      prefix: Number($("#fenwickPrefix").value),
    };
    if ($("#customFenwickArray").checked) {
      const array = parseArray($("#fenwickArrayInput").value);
      if (array.length < 2) {
        showInputError("请至少填写两个有效整数，例如：4,7,1");
        return;
      }
      payload.array = array;
    }
  } else if (state.algo === "kruskal") {
    url = "/api/kruskal";
    payload = {
      seed,
      nodes: Number($("#kruskalNodes").value),
    };
    if ($("#customKruskalEdges").checked) {
      const edges = parseWeightedEdges($("#kruskalEdgesInput").value);
      if (!edges.length) {
        showInputError("请至少填写一条有效带权边，例如：0,1,4");
        return;
      }
      payload.edges = edges;
    }
  } else if (state.algo === "sieve") {
    url = "/api/sieve";
    payload = {
      n: Number($("#sieveN").value),
    };
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    state.data = await res.json();
    state.step = 0;
    $("#status").textContent = "就绪";
    render();
  } catch (error) {
    $("#status").textContent = "异常";
    $("#message").textContent = `生成失败：${error.message}`;
    $("#stateDump").textContent = "{}";
    updateButtonState();
  }
}

function showInputError(message) {
  $("#status").textContent = "待修正";
  $("#message").textContent = message;
  $("#stateDump").textContent = "{}";
  $("#headerProgress").textContent = "0 / 0";
  $("#stepCounter").textContent = "0 / 0";
  $("#progressBar").style.width = "0%";
  state.data = null;
  updateButtonState();
}

function parseItems(text) {
  return text
    .split(/\n+/)
    .map((line, index) => {
      const parts = line
        .trim()
        .split(/[,，\s]+/)
        .filter(Boolean);
      if (parts.length < 2) return null;
      const hasName = parts.length >= 3 && Number.isNaN(Number(parts[0]));
      const name = hasName ? parts[0] : `物品${index + 1}`;
      const weight = Number(hasName ? parts[1] : parts[0]);
      const value = Number(hasName ? parts[2] : parts[1]);
      if (!Number.isFinite(weight) || !Number.isFinite(value) || weight <= 0 || value < 0) return null;
      return { name, weight: Math.round(weight), value: Math.round(value) };
    })
    .filter(Boolean);
}

function parseEdges(text) {
  return text
    .split(/\n+/)
    .map((line) => {
      const parts = line
        .trim()
        .split(/[,，\s]+/)
        .filter(Boolean)
        .map(Number);
      if (parts.length < 2 || parts.some((value) => !Number.isInteger(value))) return null;
      return [parts[0], parts[1]];
    })
    .filter(Boolean);
}

function parseWeightedEdges(text) {
  return text
    .split(/\n+/)
    .map((line) => {
      const parts = line
        .trim()
        .split(/[,，\s]+/)
        .filter(Boolean)
        .map(Number);
      if (parts.length < 3 || parts.some((value) => !Number.isInteger(value))) return null;
      return [parts[0], parts[1], parts[2]];
    })
    .filter(Boolean);
}

function parseArray(text) {
  return (text.match(/-?\d+/g) || [])
    .map(Number)
    .filter((value) => Number.isInteger(value));
}

async function pasteSampleFromClipboard() {
  let text = "";
  try {
    text = await navigator.clipboard.readText();
  } catch (error) {
    showInputError("浏览器暂时无法读取剪贴板。请先复制样例，再点击页面中的“粘贴样例”按钮。");
    return;
  }

  if (!text.trim()) {
    showInputError("剪贴板为空，请先从题面或样例区复制数据。");
    return;
  }

  const result = applyPastedSample(state.algo, text);
  if (!result.ok) {
    showInputError(result.message || "没有识别到适合当前算法的样例数据。");
    return;
  }
  $("#message").textContent = result.message;
  await generate();
}

function applyPastedSample(algo, rawText) {
  const text = normalizeSampleText(rawText);
  if (algo === "astar") return applyPastedAstar(text);
  if (algo === "knapsack") return applyPastedKnapsack(text);
  if (algo === "union") return applyPastedUnion(text);
  if (algo === "dijkstra") return applyPastedDijkstra(text);
  if (algo === "topo") return applyPastedTopo(text);
  if (algo === "kmp") return applyPastedKmp(text);
  if (algo === "quick") return applyPastedArray(text, "#customArray", "#arrayInput", "#sortCount", "快速排序");
  if (algo === "bfs") return applyPastedGraph(text, "#customBfsEdges", "#bfsEdgesInput", "#bfsNodes", "#bfsStart", "BFS");
  if (algo === "dfs") return applyPastedDfs(text);
  if (algo === "binary") return applyPastedBinary(text);
  if (algo === "merge") return applyPastedArray(text, "#customMergeArray", "#mergeArrayInput", "#mergeCount", "归并排序");
  if (algo === "trie") return applyPastedTrie(text);
  if (algo === "fenwick") return applyPastedFenwick(text);
  if (algo === "kruskal") return applyPastedKruskal(text);
  if (algo === "sieve") return applyPastedSieve(text);
  return { ok: false, message: "当前算法暂不支持粘贴样例。" };
}

function normalizeSampleText(text) {
  return text
    .replace(/[：；]/g, (ch) => (ch === "：" ? ":" : ";"))
    .replace(/[，]/g, ",")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'");
}

function extractBracketValue(text, names = []) {
  for (const name of names) {
    const match = new RegExp(`${name}\\s*=`, "i").exec(text);
    if (!match) continue;
    const start = text.indexOf("[", match.index);
    const value = readBalanced(text, start, "[", "]");
    if (value) return value;
  }
  const first = text.indexOf("[");
  return readBalanced(text, first, "[", "]");
}

function readBalanced(text, start, open, close) {
  if (start < 0 || text[start] !== open) return "";
  let depth = 0;
  for (let index = start; index < text.length; index += 1) {
    if (text[index] === open) depth += 1;
    if (text[index] === close) depth -= 1;
    if (depth === 0) return text.slice(start, index + 1);
  }
  return "";
}

function parseNumberMatrix(text, names = []) {
  const source = extractBracketValue(text, names) || text;
  const rows = [...source.matchAll(/\[([^\[\]]+)\]/g)]
    .map((match) => parseArray(match[1]))
    .filter((row) => row.length);
  if (rows.length) return rows;
  const flat = parseArray(source);
  return flat.length ? [flat] : [];
}

function parseNumericTuples(text, width, names = []) {
  const source = extractBracketValue(text, names) || text;
  const bracketRows = parseNumberMatrix(source)
    .filter((row) => row.length >= width)
    .map((row) => row.slice(0, width));
  if (bracketRows.length && !bracketRows.some((row) => row.length > width * 2)) return bracketRows;

  const parenRows = [...source.matchAll(/\(([^()]+)\)/g)]
    .map((match) => parseArray(match[1]))
    .filter((row) => row.length >= width)
    .map((row) => row.slice(0, width));
  if (parenRows.length) return parenRows;

  const lineRows = source
    .split(/\n+/)
    .map((line) => parseArray(line))
    .filter((row) => row.length >= width)
    .map((row) => row.slice(0, width));
  if (lineRows.length > 1) return lineRows;

  const nums = parseArray(source);
  const tuples = [];
  for (let index = 0; index + width - 1 < nums.length; index += width) {
    tuples.push(nums.slice(index, index + width));
  }
  return tuples;
}

function extractNumberByNames(text, names) {
  for (const name of names) {
    const match = new RegExp(`${name}\\s*=\\s*(-?\\d+)`, "i").exec(text);
    if (match) return Number(match[1]);
  }
  return null;
}

function extractStringByNames(text, names) {
  for (const name of names) {
    const match = new RegExp(`${name}\\s*=\\s*['"]([^'"]+)['"]`, "i").exec(text);
    if (match) return match[1];
  }
  return "";
}

function clampToRange(selector, value) {
  const input = $(selector);
  const min = Number(input.min || 0);
  const max = Number(input.max || value);
  return Math.max(min, Math.min(max, value));
}

function inferNodeCountFromEdges(edges, fallback = 2) {
  const maxNode = edges.reduce((max, edge) => Math.max(max, edge[0] ?? -1, edge[1] ?? -1), -1);
  return Math.max(fallback, maxNode + 1);
}

function normalizeOneBasedEdges(edges, nodes) {
  const endpointValues = edges.flatMap((edge) => edge.slice(0, 2));
  const minValue = Math.min(...endpointValues);
  const maxValue = Math.max(...endpointValues);
  if (minValue >= 1 && maxValue <= nodes) {
    return edges.map((edge) => [edge[0] - 1, edge[1] - 1, ...edge.slice(2)]);
  }
  return edges;
}

function applyPastedAstar(text) {
  const matrix = parseNumberMatrix(text, ["grid", "matrix", "maze"]);
  if (matrix.length < 2 || matrix[0].length < 2) {
    return { ok: false, message: "A* 需要复制二维网格，例如 grid=[[0,0,0],[1,1,0],[1,1,0]]。" };
  }
  const size = clampToRange("#gridSize", Math.max(matrix.length, matrix[0].length));
  setRangeValue("#gridSize", size);
  setCheckbox("#customMap", true);
  resetCustomAstar();
  customAstar.size = size;
  customAstar.start = [0, 0];
  customAstar.goal = [size - 1, size - 1];
  customAstar.walls = new Set();
  matrix.slice(0, size).forEach((row, r) => {
    row.slice(0, size).forEach((value, c) => {
      if (value === 1 && !(r === 0 && c === 0) && !(r === size - 1 && c === size - 1)) {
        customAstar.walls.add(`${r},${c}`);
      }
    });
  });
  renderCustomAstarEditor();
  return { ok: true, message: `已从剪贴板导入 ${size}x${size} A* 网格。` };
}

function applyPastedKnapsack(text) {
  const nums = parseArray(text);
  let capacity = extractNumberByNames(text, ["T", "capacity", "Capacity", "背包容量", "总时间"]);
  let pairs = parseNumericTuples(text, 2, ["items", "herbs"]);
  if (nums.length >= 4 && capacity === null && nums.length % 2 === 0) {
    pairs = nums.map((_, index) => nums.slice(index, index + 2)).filter((_, index) => index % 2 === 0);
  } else if (nums.length >= 4 && (nums.length - 2) % 2 === 0) {
    capacity ??= nums[0];
    const count = nums[1];
    if (count === (nums.length - 2) / 2) {
      pairs = [];
      for (let index = 2; index + 1 < nums.length; index += 2) pairs.push([nums[index], nums[index + 1]]);
    }
  }
  if (!pairs.length) {
    return { ok: false, message: "背包需要复制容量和物品，例如 T=70, herbs=(71,100),(69,1),(1,2)。" };
  }
  capacity ??= Math.max(1, pairs.reduce((sum, item) => sum + item[0], 0));
  setCheckbox("#customItems", true);
  setRangeValue("#capacity", clampToRange("#capacity", capacity));
  setRangeValue("#itemCount", clampToRange("#itemCount", pairs.length));
  $("#itemsInput").value = pairs.slice(0, 10).map((item, index) => `物品${index + 1},${item[0]},${item[1]}`).join("\n");
  return { ok: true, message: `已导入 ${Math.min(pairs.length, 10)} 个背包物品。` };
}

function applyPastedUnion(text) {
  const matrix = parseNumberMatrix(text, ["isConnected", "connected", "matrix"]);
  let edges = [];
  if (matrix.length > 1 && matrix.every((row) => row.length === matrix.length)) {
    matrix.forEach((row, i) => row.forEach((value, j) => {
      if (j > i && value === 1) edges.push([i, j]);
    }));
    setRangeValue("#nodeCount", clampToRange("#nodeCount", matrix.length));
  } else {
    edges = parseNumericTuples(text, 2, ["edges", "pairs"]);
    if (edges.length) setRangeValue("#nodeCount", clampToRange("#nodeCount", inferNodeCountFromEdges(edges)));
  }
  if (!edges.length) return { ok: false, message: "并查集需要复制连通矩阵或边列表，例如 isConnected=[[1,1,0],[1,1,0],[0,0,1]]。" };
  setCheckbox("#customEdges", true);
  $("#edgesInput").value = edges.map((edge) => edge.join(",")).join("\n");
  return { ok: true, message: `已导入 ${edges.length} 条并查集连边。` };
}

function applyPastedDijkstra(text) {
  let edges = parseNumericTuples(text, 3, ["times", "edges"]);
  if (!edges.length) return { ok: false, message: "Dijkstra 需要复制三元组边，例如 times=[[2,1,1],[2,3,1],[3,4,1]], n=4, k=2。" };
  const parsedN = extractNumberByNames(text, ["n", "nodes"]);
  const nodes = clampToRange("#dijkstraNodes", parsedN || inferNodeCountFromEdges(edges));
  edges = normalizeOneBasedEdges(edges, nodes);
  const source = extractNumberByNames(text, ["k", "source", "start"]) ?? 0;
  setCheckbox("#customWeightedEdges", true);
  setRangeValue("#dijkstraNodes", nodes);
  syncDijkstraNodeRanges();
  setRangeValue("#sourceNode", clampToRange("#sourceNode", source > 0 && parsedN ? source - 1 : source));
  setRangeValue("#targetNode", clampToRange("#targetNode", nodes - 1));
  $("#weightedEdgesInput").value = edges.map((edge) => edge.join(",")).join("\n");
  return { ok: true, message: `已导入 ${edges.length} 条 Dijkstra 带权边。` };
}

function applyPastedTopo(text) {
  const isPrerequisite = /prerequisites/i.test(text);
  let edges = parseNumericTuples(text, 2, ["prerequisites", "edges"]);
  if (!edges.length) return { ok: false, message: "拓扑排序需要复制有向边，例如 numCourses=2, prerequisites=[[1,0]]。" };
  const nodes = extractNumberByNames(text, ["numCourses", "n", "nodes"]) || inferNodeCountFromEdges(edges);
  if (isPrerequisite) edges = edges.map(([to, from]) => [from, to]);
  setCheckbox("#customTopoEdges", true);
  setRangeValue("#topoNodes", clampToRange("#topoNodes", nodes));
  $("#topoEdgesInput").value = edges.map((edge) => edge.join(",")).join("\n");
  return { ok: true, message: `已导入 ${edges.length} 条拓扑有向边。` };
}

function applyPastedKmp(text) {
  const haystack = extractStringByNames(text, ["haystack", "text", "s"]) || "";
  const needle = extractStringByNames(text, ["needle", "pattern", "p"]) || "";
  const quoted = [...text.matchAll(/['"]([^'"]+)['"]/g)].map((match) => match[1]);
  const finalText = haystack || quoted[0] || "";
  const finalPattern = needle || quoted[1] || "";
  if (!finalText || !finalPattern) return { ok: false, message: "KMP 需要复制文本串和模式串，例如 haystack='sadbutsad', needle='sad'。" };
  $("#kmpText").value = finalText;
  $("#kmpPattern").value = finalPattern;
  return { ok: true, message: `已导入 KMP 文本串和模式串。` };
}

function applyPastedArray(text, checkSelector, inputSelector, countSelector, label) {
  const array = parseArray(extractBracketValue(text, ["nums", "array", "arr"]) || text);
  if (array.length < 2) return { ok: false, message: `${label} 需要复制数组，例如 nums=[5,2,3,1]。` };
  setCheckbox(checkSelector, true);
  $(inputSelector).value = array.join(", ");
  setRangeValue(countSelector, clampToRange(countSelector, array.length));
  return { ok: true, message: `已为${label}导入 ${array.length} 个数组元素。` };
}

function applyPastedGraph(text, checkSelector, inputSelector, countSelector, startSelector, label) {
  const edges = parseNumericTuples(text, 2, ["edges"]);
  if (!edges.length) return { ok: false, message: `${label} 需要复制边列表，例如 edges=[[0,1],[0,2],[1,3]]。` };
  setCheckbox(checkSelector, true);
  setRangeValue(countSelector, clampToRange(countSelector, inferNodeCountFromEdges(edges)));
  setRangeValue(startSelector, clampToRange(startSelector, extractNumberByNames(text, ["start", "source"]) ?? 0));
  $(inputSelector).value = edges.map((edge) => edge.join(",")).join("\n");
  return { ok: true, message: `已为${label}导入 ${edges.length} 条无向边。` };
}

function applyPastedDfs(text) {
  const matrix = parseNumberMatrix(text, ["grid", "matrix"]);
  if (matrix.length > 1) {
    const idMap = new Map();
    let id = 0;
    matrix.forEach((row, r) => row.forEach((value, c) => {
      if (value === 1) idMap.set(`${r},${c}`, id++);
    }));
    const edges = [];
    for (const [key, from] of idMap.entries()) {
      const [r, c] = key.split(",").map(Number);
      [[r + 1, c], [r, c + 1]].forEach(([nr, nc]) => {
        const to = idMap.get(`${nr},${nc}`);
        if (to !== undefined) edges.push([from, to]);
      });
    }
    if (idMap.size > 1) {
      setCheckbox("#customDfsEdges", true);
      setRangeValue("#dfsNodes", clampToRange("#dfsNodes", idMap.size));
      setRangeValue("#dfsStart", 0);
      $("#dfsEdgesInput").value = edges.map((edge) => edge.join(",")).join("\n");
      return { ok: true, message: `已将网格岛屿样例转换为 ${idMap.size} 个陆地节点的 DFS 图。` };
    }
  }
  return applyPastedGraph(text, "#customDfsEdges", "#dfsEdgesInput", "#dfsNodes", "#dfsStart", "DFS");
}

function applyPastedBinary(text) {
  const result = applyPastedArray(text, "#customBinaryArray", "#binaryArrayInput", "#binaryCount", "二分查找");
  if (!result.ok) return result;
  const target = extractNumberByNames(text, ["target", "x"]);
  if (target !== null) $("#binaryTarget").value = String(target);
  return { ok: true, message: `已导入二分数组${target !== null ? `，目标值 ${target}` : ""}。` };
}

function applyPastedTrie(text) {
  const quoted = [...text.matchAll(/['"]([a-zA-Z]+)['"]/g)].map((match) => match[1]);
  const words = quoted.length ? [...new Set(quoted)] : text.split(/\s+/).filter((word) => /^[a-zA-Z]+$/.test(word));
  if (!words.length) return { ok: false, message: "Trie 需要复制英文单词，例如 insert('apple'), search('app')。" };
  $("#trieWords").value = words.slice(0, 12).join("\n");
  $("#trieQuery").value = words.at(-1);
  return { ok: true, message: `已导入 ${Math.min(words.length, 12)} 个 Trie 单词。` };
}

function applyPastedFenwick(text) {
  const result = applyPastedArray(text, "#customFenwickArray", "#fenwickArrayInput", "#fenwickCount", "树状数组");
  if (!result.ok) return result;
  const range = parseNumericTuples(text, 2, ["sumRange"]);
  const prefix = range.length ? range[0][1] + 1 : parseArray($("#fenwickArrayInput").value).length;
  setRangeValue("#fenwickPrefix", clampToRange("#fenwickPrefix", prefix));
  return { ok: true, message: `已导入树状数组数据，查询前缀设置为 ${$("#fenwickPrefix").value}。` };
}

function applyPastedKruskal(text) {
  const points = parseNumericTuples(text, 2, ["points"]);
  if (points.length >= 2 && /points/i.test(text)) {
    const limited = points.slice(0, 8);
    const edges = [];
    for (let i = 0; i < limited.length; i += 1) {
      for (let j = i + 1; j < limited.length; j += 1) {
        edges.push([i, j, Math.abs(limited[i][0] - limited[j][0]) + Math.abs(limited[i][1] - limited[j][1])]);
      }
    }
    setCheckbox("#customKruskalEdges", true);
    setRangeValue("#kruskalNodes", clampToRange("#kruskalNodes", limited.length));
    $("#kruskalEdgesInput").value = edges.map((edge) => edge.join(",")).join("\n");
    return { ok: true, message: `已将 ${limited.length} 个点转换为 Kruskal 完全图边权。` };
  }
  const edges = parseNumericTuples(text, 3, ["edges"]);
  if (!edges.length) return { ok: false, message: "Kruskal 需要复制点集 points=[[0,0],[2,2]] 或三元组边。" };
  setCheckbox("#customKruskalEdges", true);
  setRangeValue("#kruskalNodes", clampToRange("#kruskalNodes", inferNodeCountFromEdges(edges)));
  $("#kruskalEdgesInput").value = edges.map((edge) => edge.join(",")).join("\n");
  return { ok: true, message: `已导入 ${edges.length} 条 Kruskal 带权边。` };
}

function applyPastedSieve(text) {
  const n = extractNumberByNames(text, ["n"]) ?? parseArray(text)[0];
  if (!Number.isInteger(n)) return { ok: false, message: "埃氏筛需要复制 n，例如 n=100。" };
  setRangeValue("#sieveN", clampToRange("#sieveN", n));
  return { ok: true, message: `已导入筛选上界 n=${$("#sieveN").value}。` };
}

function syncDijkstraNodeRanges() {
  const nodes = Number($("#dijkstraNodes").value);
  ["#sourceNode", "#targetNode"].forEach((selector) => {
    const input = $(selector);
    input.max = String(nodes - 1);
    if (Number(input.value) >= nodes) input.value = String(nodes - 1);
    input.dispatchEvent(new Event("input"));
  });
}

function syncSingleRange(countSelector, valueSelector, minValue = 0) {
  const count = Number($(countSelector).value);
  const input = $(valueSelector);
  input.max = String(count - 1 + minValue);
  if (Number(input.value) > Number(input.max)) input.value = input.max;
  if (Number(input.value) < minValue) input.value = String(minValue);
  input.dispatchEvent(new Event("input"));
}

function buildConceptData(algo) {
  const item = getConceptItem(algo);
  const guide = getAlgoGuide(algo);
  const type = getConceptType(item);
  const phases = guide.pseudo;
  return {
    mode: "concept",
    item,
    type,
    guide,
    steps: phases.map((phase, index) => ({
      phase,
      phaseIndex: index,
      type,
      active: getConceptActiveLabel(type, index),
      scale: `${index + 1}/${phases.length}`,
      message: `${item.name}：${phase}`,
      values: makeConceptValues(type, index),
    })),
  };
}

function getConceptActiveLabel(type, index) {
  const labels = {
    array: ["输入", "区间", "候选", "结果", "答案"],
    graph: ["建图", "起点", "邻边", "标记", "答案"],
    table: ["状态", "边界", "枚举", "依赖", "答案"],
    deque: ["朴素", "候选", "维护", "淘汰", "最优"],
    string: ["文本", "指针", "比较", "回退", "匹配"],
    structure: ["初始化", "操作", "定位", "维护", "返回"],
    tree: ["建树", "预处理", "跳转", "合并", "答案"],
    math: ["输入", "公式", "变量", "终止", "结果"],
    geometry: ["点集", "排序", "判定", "维护", "输出"],
  };
  const list = labels[type] || labels.array;
  return list[index] || list.at(-1);
}

function makeConceptValues(type, index) {
  const base = [26, 54, 32, 76, 45, 68, 38, 84, 57, 42];
  if (type === "math") return base.slice(0, 7).map((value, i) => Math.max(1, value - index * (i + 3)));
  if (type === "geometry") return [[12, 68], [24, 34], [38, 82], [52, 28], [68, 54], [78, 18], [88, 76]];
  if (type === "string") return "algorithm".split("");
  return base.map((value, i) => (i <= index + 2 ? value : Math.round(value * 0.72)));
}

function move(delta) {
  if (!state.data) return;
  state.step = Math.max(0, Math.min(state.data.steps.length - 1, state.step + delta));
  render();
}

function render() {
  if (!state.data) return;
  const step = state.data.steps[state.step];
  const total = state.data.steps.length;
  const pct = total <= 1 ? 100 : Math.round((state.step / (total - 1)) * 100);
  $("#stepCounter").textContent = `${state.step + 1} / ${total}`;
  $("#headerProgress").textContent = `${state.step + 1} / ${total}`;
  $("#progressBar").style.width = `${pct}%`;
  $("#message").textContent = step.message || "";
  $("#stateDump").textContent = JSON.stringify(compactState(step), null, 2);
  renderMetrics(step);
  renderPseudo();
  renderSourceCode();
  updateButtonState();

  if (state.algo === "astar") renderAstar(step);
  if (state.algo === "knapsack") renderKnapsack(step);
  if (state.algo === "union") renderUnion(step);
  if (state.algo === "dijkstra") renderDijkstra(step);
  if (state.algo === "topo") renderTopo(step);
  if (state.algo === "kmp") renderKmp(step);
  if (state.algo === "quick") renderQuick(step);
  if (state.algo === "bfs") renderBfs(step);
  if (state.algo === "dfs") renderDfs(step);
  if (state.algo === "binary") renderBinary(step);
  if (state.algo === "merge") renderMerge(step);
  if (state.algo === "trie") renderTrie(step);
  if (state.algo === "fenwick") renderFenwick(step);
  if (state.algo === "kruskal") renderKruskal(step);
  if (state.algo === "sieve") renderSieve(step);
  if (isConceptAlgo(state.algo)) renderConcept(step);
}

function updateButtonState() {
  const hasData = Boolean(state.data);
  $("#prev").disabled = !hasData || state.step <= 0;
  $("#next").disabled = !hasData || state.step >= state.data.steps.length - 1;
}

function renderConcept(step) {
  const item = state.data.item;
  const type = state.data.type;
  const guide = state.data.guide;
  const board = document.createElement("div");
  board.className = `concept-board concept-${type}`;

  const rail = document.createElement("div");
  rail.className = "concept-rail";
  guide.pseudo.forEach((phase, index) => {
    const node = document.createElement("div");
    node.className = "concept-phase";
    if (index < step.phaseIndex) node.classList.add("done");
    if (index === step.phaseIndex) node.classList.add("active");
    node.innerHTML = `<span>${index + 1}</span><strong>${phase}</strong>`;
    rail.appendChild(node);
  });

  const stage = document.createElement("div");
  stage.className = "concept-stage";
  stage.appendChild(renderConceptVisual(step));

  const detail = document.createElement("div");
  detail.className = "concept-detail";
  const title = document.createElement("strong");
  title.textContent = `${item.category} / ${item.name}`;
  const desc = document.createElement("p");
  desc.textContent = item.desc;
  const invariant = document.createElement("p");
  invariant.textContent = `当前观察点：${step.phase}。这一层可视化用于说明核心过程，适合后续继续升级为题目级精确执行器。`;
  const tags = document.createElement("div");
  tags.className = "concept-tags";
  guide.scenes.forEach((scene) => {
    const tag = document.createElement("span");
    tag.textContent = scene;
    tags.appendChild(tag);
  });
  detail.append(title, desc, invariant, tags);

  board.append(rail, stage, detail);
  $("#conceptView").replaceChildren(board);
}

function renderConceptVisual(step) {
  if (step.type === "graph") return renderConceptGraph(step);
  if (step.type === "table" || step.type === "deque") return renderConceptTable(step);
  if (step.type === "string") return renderConceptString(step);
  if (step.type === "tree") return renderConceptTree(step);
  if (step.type === "math") return renderConceptMath(step);
  if (step.type === "geometry") return renderConceptGeometry(step);
  return renderConceptArray(step);
}

function renderConceptArray(step) {
  const wrap = document.createElement("div");
  wrap.className = "concept-array";
  step.values.forEach((value, index) => {
    const bar = document.createElement("div");
    bar.className = "concept-bar";
    if (index < step.phaseIndex + 2) bar.classList.add("done");
    if (index === step.phaseIndex + 2) bar.classList.add("active");
    bar.style.height = `${Math.max(24, value)}%`;
    bar.textContent = value;
    wrap.appendChild(bar);
  });
  return wrap;
}

function renderConceptGraph(step) {
  const wrap = document.createElement("div");
  wrap.className = "concept-graph";
  const edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [4, 6], [5, 7]];
  edges.forEach(([a, b], index) => {
    const edge = document.createElement("span");
    edge.className = "concept-edge";
    edge.dataset.edge = `${a}-${b}`;
    if (index < step.phaseIndex + 1) edge.classList.add("active");
    wrap.appendChild(edge);
  });
  for (let index = 0; index < 8; index += 1) {
    const node = document.createElement("span");
    node.className = "concept-node";
    if (index < step.phaseIndex + 1) node.classList.add("done");
    if (index === step.phaseIndex + 1) node.classList.add("active");
    node.textContent = index;
    wrap.appendChild(node);
  }
  return wrap;
}

function renderConceptTable(step) {
  const wrap = document.createElement("div");
  wrap.className = "concept-table";
  for (let r = 0; r < 5; r += 1) {
    for (let c = 0; c < 6; c += 1) {
      const cell = document.createElement("span");
      const order = r * 6 + c;
      cell.textContent = order % 7;
      if (order < (step.phaseIndex + 1) * 5) cell.classList.add("done");
      if (order === (step.phaseIndex + 1) * 5) cell.classList.add("active");
      if (order === (step.phaseIndex + 1) * 5 - 2) cell.classList.add("dep");
      wrap.appendChild(cell);
    }
  }
  return wrap;
}

function renderConceptString(step) {
  const wrap = document.createElement("div");
  wrap.className = "concept-string";
  step.values.forEach((char, index) => {
    const cell = document.createElement("span");
    cell.textContent = char;
    if (index < step.phaseIndex + 1) cell.classList.add("done");
    if (index === step.phaseIndex + 1) cell.classList.add("active");
    wrap.appendChild(cell);
  });
  return wrap;
}

function renderConceptTree(step) {
  const wrap = document.createElement("div");
  wrap.className = "concept-tree";
  for (let index = 0; index < 9; index += 1) {
    const node = document.createElement("span");
    node.textContent = index + 1;
    if (index < step.phaseIndex + 2) node.classList.add("done");
    if (index === step.phaseIndex + 2) node.classList.add("active");
    wrap.appendChild(node);
  }
  return wrap;
}

function renderConceptMath(step) {
  const wrap = document.createElement("div");
  wrap.className = "concept-math";
  step.values.forEach((value, index) => {
    const row = document.createElement("div");
    row.className = "concept-equation";
    if (index === step.phaseIndex) row.classList.add("active");
    row.innerHTML = `<strong>x${index}</strong><span>${value}</span><em>${index <= step.phaseIndex ? "已更新" : "待推导"}</em>`;
    wrap.appendChild(row);
  });
  return wrap;
}

function renderConceptGeometry(step) {
  const wrap = document.createElement("div");
  wrap.className = "concept-geometry";
  step.values.forEach(([x, y], index) => {
    const point = document.createElement("span");
    point.className = "concept-point";
    if (index < step.phaseIndex + 2) point.classList.add("done");
    if (index === step.phaseIndex + 2) point.classList.add("active");
    point.style.left = `${x}%`;
    point.style.top = `${y}%`;
    point.textContent = index + 1;
    wrap.appendChild(point);
  });
  return wrap;
}

async function exportSnapshot() {
  const target = $("#visualExportArea");
  const width = Math.max(900, target.offsetWidth);
  const height = Math.max(640, target.offsetHeight);
  const css = Array.from(document.styleSheets)
    .map((sheet) => {
      try {
        return Array.from(sheet.cssRules).map((rule) => rule.cssText).join("\n");
      } catch (error) {
        return "";
      }
    })
    .join("\n");
  const clone = target.cloneNode(true);
  clone.style.width = `${width}px`;
  clone.style.height = `${height}px`;
  const html = `
    <div xmlns="http://www.w3.org/1999/xhtml">
      <style>${css}</style>
      ${clone.outerHTML}
    </div>
  `;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <foreignObject width="100%" height="100%">${html}</foreignObject>
    </svg>
  `;
  const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }));
  const img = new Image();
  img.decoding = "async";
  img.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = width * 2;
    canvas.height = height * 2;
    const ctx = canvas.getContext("2d");
    ctx.scale(2, 2);
    ctx.fillStyle = "#edf2f6";
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0);
    URL.revokeObjectURL(url);
    canvas.toBlob((blob) => {
      if (!blob) {
        showExportMessage("截图生成失败，请改用浏览器截图。");
        return;
      }
      downloadBlob(blob, `${state.algo}-snapshot.png`);
      showExportMessage("当前可视化截图已导出。");
    }, "image/png");
  };
  img.onerror = () => {
    URL.revokeObjectURL(url);
    showExportMessage("截图生成失败，请改用浏览器截图。");
  };
  img.src = url;
}

function exportJson() {
  if (!state.data) {
    showExportMessage("请先生成算法步骤。");
    return;
  }
  downloadText(`${state.algo}-steps.json`, "application/json", JSON.stringify({
    algorithm: ALGO_META[state.algo].name,
    exportedAt: new Date().toISOString(),
    data: state.data,
  }, null, 2));
  showExportMessage("步骤 JSON 已导出。");
}

function exportReport() {
  if (!state.data) {
    showExportMessage("请先生成算法步骤。");
    return;
  }
  const guide = ALGO_GUIDE[state.algo];
  const step = state.data.steps[state.step];
  const report = [
    `# ${ALGO_META[state.algo].name} 运行报告`,
    "",
    `- 导出时间：${new Date().toLocaleString()}`,
    `- 当前步骤：${state.step + 1} / ${state.data.steps.length}`,
    `- 复杂度：${guide.complexity}`,
    `- 当前说明：${step.message || ""}`,
    "",
    "## 核心思想",
    "",
    guide.idea,
    "",
    "## 适用场景",
    "",
    ...guide.scenes.map((scene) => `- ${scene}`),
    "",
    "## 伪代码",
    "",
    ...guide.pseudo.map((line, index) => `${index + 1}. ${line}`),
    "",
    "## 当前状态快照",
    "",
    "```json",
    JSON.stringify(compactState(step), null, 2),
    "```",
    "",
  ].join("\n");
  downloadText(`${state.algo}-report.md`, "text/markdown", report);
  showExportMessage("Markdown 运行报告已导出。");
}

function downloadText(filename, mime, text) {
  downloadBlob(new Blob([text], { type: `${mime};charset=utf-8` }), filename);
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 300);
}

function showExportMessage(message) {
  $("#message").textContent = message;
}

function getSavedCaseList() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEYS.cases) || "[]");
    return Array.isArray(value) ? value : [];
  } catch (error) {
    return [];
  }
}

function writeSavedCaseList(list) {
  localStorage.setItem(STORAGE_KEYS.cases, JSON.stringify(list.slice(0, 12)));
  renderSavedCases();
}

function collectControlValues() {
  const values = {};
  $$(".controls input, .controls textarea").forEach((input) => {
    if (!input.id) return;
    values[input.id] = input.type === "checkbox" ? input.checked : input.value;
  });
  return values;
}

function restoreControlValues(values) {
  Object.entries(values).forEach(([id, value]) => {
    const input = $(`#${id}`);
    if (!input) return;
    if (input.type === "checkbox") {
      input.checked = Boolean(value);
      input.dispatchEvent(new Event("change"));
    } else {
      input.value = value;
      input.dispatchEvent(new Event("input"));
    }
  });
}

function saveCurrentCase() {
  const list = getSavedCaseList();
  const title = `${ALGO_META[state.algo].name} 案例 ${new Date().toLocaleTimeString()}`;
  list.unshift({
    id: Date.now(),
    title,
    algo: state.algo,
    createdAt: new Date().toISOString(),
    values: collectControlValues(),
  });
  writeSavedCaseList(list);
  $("#message").textContent = `已保存案例：${title}`;
}

async function loadSavedCase(item) {
  stopDemo();
  state.algo = item.algo;
  restoreControlValues(item.values);
  await switchAlgorithm(item.algo);
  $("#message").textContent = `已载入保存案例：${item.title}`;
}

function deleteSavedCase(id) {
  writeSavedCaseList(getSavedCaseList().filter((item) => item.id !== id));
}

function clearSavedCases() {
  localStorage.removeItem(STORAGE_KEYS.cases);
  renderSavedCases();
  $("#message").textContent = "已清空本地保存案例。";
}

function renderSavedCases() {
  const list = getSavedCaseList();
  if (!list.length) {
    const empty = document.createElement("p");
    empty.className = "saved-empty";
    empty.textContent = "暂无本地案例。";
    $("#savedCases").replaceChildren(empty);
    return;
  }
  $("#savedCases").replaceChildren(
    ...list.map((item) => {
      const row = document.createElement("div");
      row.className = "saved-case";
      const open = document.createElement("button");
      open.type = "button";
      open.textContent = item.title;
      open.addEventListener("click", () => loadSavedCase(item));
      const del = document.createElement("button");
      del.type = "button";
      del.textContent = "删除";
      del.addEventListener("click", () => deleteSavedCase(item.id));
      row.append(open, del);
      return row;
    })
  );
}

function resetCustomAstar() {
  const size = Number($("#gridSize").value);
  customAstar.size = size;
  customAstar.start = [0, 0];
  customAstar.goal = [size - 1, size - 1];
  customAstar.walls = new Set();
}

function ensureCustomAstar() {
  const size = Number($("#gridSize").value);
  if (customAstar.size !== size) {
    resetCustomAstar();
  }
}

function renderCustomAstarEditor() {
  ensureCustomAstar();
  const size = customAstar.size;
  $("#status").textContent = "编辑中";
  $("#headerProgress").textContent = "自定义";
  $("#stepCounter").textContent = "自定义地图";
  $("#progressBar").style.width = "0%";
  $("#message").textContent = `当前工具：${toolName(customAstar.tool)}。点击网格后再点“生成”运行 A*。`;
  $("#metricA").textContent = customAstar.walls.size;
  $("#metricB").textContent = `${customAstar.start[0]},${customAstar.start[1]}`;
  $("#metricC").textContent = `${customAstar.goal[0]},${customAstar.goal[1]}`;
  $("#stateDump").textContent = JSON.stringify(
    {
      mode: "custom-map-editor",
      size,
      start: customAstar.start,
      goal: customAstar.goal,
      walls: [...customAstar.walls].map((key) => key.split(",").map(Number)),
    },
    null,
    2
  );
  const grid = document.createElement("div");
  grid.className = "grid";
  grid.style.gridTemplateColumns = `repeat(${size}, 1fr)`;

  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      const cell = document.createElement("button");
      const key = `${r},${c}`;
      cell.type = "button";
      cell.className = "cell editable";
      cell.setAttribute("aria-label", `单元格 ${r},${c}`);
      if (customAstar.walls.has(key)) cell.classList.add("wall");
      if (key === keyOf(customAstar.start)) cell.classList.add("start");
      if (key === keyOf(customAstar.goal)) cell.classList.add("goal");
      cell.addEventListener("click", () => editCustomCell(r, c));
      grid.appendChild(cell);
    }
  }
  $("#astarView").replaceChildren(grid);
  updateButtonState();
}

function editCustomCell(row, col) {
  const key = `${row},${col}`;
  if (customAstar.tool === "start") {
    customAstar.start = [row, col];
    customAstar.walls.delete(key);
    if (keyOf(customAstar.goal) === key) {
      customAstar.goal = [customAstar.size - 1, customAstar.size - 1];
    }
  } else if (customAstar.tool === "goal") {
    customAstar.goal = [row, col];
    customAstar.walls.delete(key);
    if (keyOf(customAstar.start) === key) {
      customAstar.start = [0, 0];
    }
  } else if (key !== keyOf(customAstar.start) && key !== keyOf(customAstar.goal)) {
    if (customAstar.walls.has(key)) {
      customAstar.walls.delete(key);
    } else {
      customAstar.walls.add(key);
    }
  }
  renderCustomAstarEditor();
}

function toolName(tool) {
  if (tool === "start") return "设置起点";
  if (tool === "goal") return "设置终点";
  return "绘制障碍";
}

function renderMetrics(step) {
  if (isConceptAlgo(state.algo)) {
    $("#metricA").textContent = step.phaseIndex + 1;
    $("#metricB").textContent = step.active;
    $("#metricC").textContent = step.scale;
    return;
  }
  if (state.algo === "astar") {
    $("#metricA").textContent = step.openSet.length;
    $("#metricB").textContent = step.closedSet.length;
    $("#metricC").textContent = step.path.length;
    return;
  }
  if (state.algo === "knapsack") {
    $("#metricA").textContent = step.i;
    $("#metricB").textContent = step.capacity;
    $("#metricC").textContent = step.table[step.i][step.capacity];
    return;
  }
  if (state.algo === "union") {
    const roots = new Set(step.parent.map((parent, index) => (parent === index ? index : parent)));
    $("#metricA").textContent = step.pair ? step.pair.join("-") : "Init";
    $("#metricB").textContent = roots.size;
    $("#metricC").textContent = new Set(step.parent).size;
    return;
  }
  if (state.algo === "dijkstra") {
    $("#metricA").textContent = step.frontier.length;
    $("#metricB").textContent = step.visited.length;
    $("#metricC").textContent = step.path.length;
    return;
  }
  if (state.algo === "topo") {
    $("#metricA").textContent = step.queue.length;
    $("#metricB").textContent = step.order.length;
    $("#metricC").textContent = state.data.nodes - step.order.length;
    return;
  }
  if (state.algo === "kmp") {
    $("#metricA").textContent = step.phase === "prefix" ? "pi" : "匹配";
    $("#metricB").textContent = step.i;
    $("#metricC").textContent = step.matches.length;
    return;
  }
  if (state.algo === "quick") {
    $("#metricA").textContent = step.lo ?? "-";
    $("#metricB").textContent = step.hi ?? "-";
    $("#metricC").textContent = step.pivot ?? "-";
    return;
  }
  if (state.algo === "bfs") {
    $("#metricA").textContent = step.queue.length;
    $("#metricB").textContent = step.visited.length;
    $("#metricC").textContent = step.order.length;
    return;
  }
  if (state.algo === "dfs") {
    $("#metricA").textContent = step.stack.length;
    $("#metricB").textContent = step.visited.length;
    $("#metricC").textContent = step.order.length;
    return;
  }
  if (state.algo === "binary") {
    $("#metricA").textContent = step.lo;
    $("#metricB").textContent = step.hi;
    $("#metricC").textContent = step.mid ?? "-";
    return;
  }
  if (state.algo === "merge") {
    $("#metricA").textContent = step.lo ?? "-";
    $("#metricB").textContent = step.hi ?? "-";
    $("#metricC").textContent = step.write ?? "-";
    return;
  }
  if (state.algo === "trie") {
    $("#metricA").textContent = step.phase === "build" ? "插入" : "查询";
    $("#metricB").textContent = step.nodes.length;
    $("#metricC").textContent = state.data.found ? "命中" : "未命中";
    return;
  }
  if (state.algo === "fenwick") {
    $("#metricA").textContent = step.phase === "build" ? "构建" : "查询";
    $("#metricB").textContent = step.index ?? "-";
    $("#metricC").textContent = step.sum ?? 0;
    return;
  }
  if (state.algo === "kruskal") {
    $("#metricA").textContent = step.currentEdge ? step.currentEdge.join("-") : "-";
    $("#metricB").textContent = step.chosen.length;
    $("#metricC").textContent = step.weight;
    return;
  }
  if (state.algo === "sieve") {
    $("#metricA").textContent = step.current ?? "-";
    $("#metricB").textContent = step.primes.length;
    $("#metricC").textContent = step.marked.length;
  }
}

function keyOf(point) {
  return `${point[0]},${point[1]}`;
}

function renderAstar(step) {
  const size = state.data.size;
  const walls = new Set(step.walls.map(keyOf));
  const open = new Set(step.openSet.map(keyOf));
  const closed = new Set(step.closedSet.map(keyOf));
  const path = new Set(step.path.map(keyOf));
  const start = keyOf(state.data.start);
  const goal = keyOf(state.data.goal);
  const current = step.current ? keyOf(step.current) : "";

  const grid = document.createElement("div");
  grid.className = "grid";
  grid.style.gridTemplateColumns = `repeat(${size}, 1fr)`;

  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      const cell = document.createElement("div");
      const k = `${r},${c}`;
      cell.className = "cell";
      if (walls.has(k)) cell.classList.add("wall");
      if (open.has(k)) cell.classList.add("open");
      if (closed.has(k)) cell.classList.add("closed");
      if (path.has(k)) cell.classList.add("path");
      if (k === current) cell.classList.add("current");
      if (k === start) cell.classList.add("start");
      if (k === goal) cell.classList.add("goal");
      grid.appendChild(cell);
    }
  }

  $("#astarView").replaceChildren(grid);
}

function renderKnapsack(step) {
  const wrap = document.createElement("div");
  const items = document.createElement("div");
  const tableWrap = document.createElement("div");
  items.className = "items";
  tableWrap.className = "table-wrap";
  state.data.items.forEach((item, index) => {
    const chip = document.createElement("span");
    chip.className = "item-chip";
    chip.textContent = `${item.name} 重量=${item.weight} 价值=${item.value}`;
    if (index + 1 === step.i) chip.style.background = "#fef3c7";
    items.appendChild(chip);
  });

  const table = document.createElement("table");
  table.className = "dp-table";
  const head = document.createElement("tr");
  head.appendChild(document.createElement("th"));
  for (let w = 0; w <= state.data.capacity; w += 1) {
    const th = document.createElement("th");
    th.textContent = w;
    head.appendChild(th);
  }
  table.appendChild(head);

  step.table.forEach((row, i) => {
    const tr = document.createElement("tr");
    const label = document.createElement("th");
    label.textContent = i;
    tr.appendChild(label);
    row.forEach((value, w) => {
      const td = document.createElement("td");
      td.textContent = value;
      if (i === step.i && w === step.capacity) td.className = "active";
      tr.appendChild(td);
    });
    table.appendChild(tr);
  });

  tableWrap.appendChild(table);
  wrap.append(items, tableWrap);
  $("#knapsackView").replaceChildren(wrap);
}

function renderUnion(step) {
  const container = $("#unionView");
  container.replaceChildren();
  const width = Math.max(620, container.clientWidth - 36);
  const height = 360;
  const radius = Math.min(width, height) * 0.36;
  const cx = width / 2;
  const cy = height / 2;
  const nodes = Array.from({ length: state.data.nodes }, (_, id) => {
    const angle = (Math.PI * 2 * id) / state.data.nodes - Math.PI / 2;
    return {
      id,
      parent: step.parent[id],
      x: cx + Math.cos(angle) * radius,
      y: cy + Math.sin(angle) * radius,
    };
  });
  const byId = new Map(nodes.map((node) => [node.id, node]));

  const svg = createSvg("svg", { class: "union-board", viewBox: `0 0 ${width} ${height}` });
  const edgeLayer = createSvg("g", {});
  const parentLayer = createSvg("g", {});
  const nodeLayer = createSvg("g", {});

  step.edges.forEach(([a, b]) => {
    const source = byId.get(a);
    const target = byId.get(b);
    edgeLayer.appendChild(
      createSvg("line", {
        x1: source.x,
        y1: source.y,
        x2: target.x,
        y2: target.y,
        stroke: "#94a3b8",
        "stroke-width": 3,
        "stroke-linecap": "round",
      })
    );
  });

  nodes.forEach((node) => {
    if (node.parent === node.id) return;
    const parent = byId.get(node.parent);
    parentLayer.appendChild(
      createSvg("line", {
        x1: node.x,
        y1: node.y,
        x2: parent.x,
        y2: parent.y,
        stroke: "#cbd5e1",
        "stroke-width": 2,
        "stroke-dasharray": "6 6",
      })
    );
  });

  nodes.forEach((node) => {
    const group = createSvg("g", {});
    group.appendChild(
      createSvg("circle", {
        cx: node.x,
        cy: node.y,
        r: 27,
        fill: node.id === node.parent ? "#2563eb" : "#0f766e",
      })
    );
    const text = createSvg("text", {
      x: node.x,
      y: node.y + 6,
      "text-anchor": "middle",
      fill: "#ffffff",
      "font-size": 16,
      "font-weight": 900,
    });
    text.textContent = node.id;
    group.appendChild(text);
    nodeLayer.appendChild(group);
  });

  svg.append(edgeLayer, parentLayer, nodeLayer);
  const parents = document.createElement("pre");
  parents.className = "union-parent";
  parents.textContent = `parent = [${step.parent.join(", ")}]\nrank   = [${step.rank.join(", ")}]`;
  container.append(svg, parents);
}

function renderDijkstra(step) {
  const container = $("#dijkstraView");
  container.replaceChildren(renderGraph({
    nodes: state.data.nodes,
    edges: state.data.edges,
    directed: false,
    current: step.current,
    activeEdge: step.edge,
    primary: new Set(step.visited),
    secondary: new Set(step.frontier),
    path: new Set(step.path),
    source: state.data.source,
    target: state.data.target,
    labels: step.dist.map((value) => (value >= 1e9 ? "∞" : String(value))),
  }));
}

function renderTopo(step) {
  const container = $("#topoView");
  container.replaceChildren(renderGraph({
    nodes: state.data.nodes,
    edges: state.data.edges,
    directed: true,
    current: step.current,
    activeEdge: step.edge,
    primary: new Set(step.order),
    secondary: new Set(step.queue),
    path: new Set(),
    source: null,
    target: null,
    labels: step.indegree.map((value) => `in=${value}`),
  }));
}

function renderGraph(config) {
  const width = 760;
  const height = 470;
  const radius = Math.min(width, height) * 0.36;
  const cx = width / 2;
  const cy = height / 2;
  const nodes = Array.from({ length: config.nodes }, (_, id) => {
    const angle = (Math.PI * 2 * id) / config.nodes - Math.PI / 2;
    return { id, x: cx + Math.cos(angle) * radius, y: cy + Math.sin(angle) * radius };
  });
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const svg = createSvg("svg", { class: "graph-board", viewBox: `0 0 ${width} ${height}` });
  if (config.directed) {
    const defs = createSvg("defs", {});
    const marker = createSvg("marker", { id: "arrow", markerWidth: 10, markerHeight: 10, refX: 16, refY: 3, orient: "auto", markerUnits: "strokeWidth" });
    marker.appendChild(createSvg("path", { d: "M0,0 L0,6 L9,3 z", fill: "#94a3b8" }));
    defs.appendChild(marker);
    svg.appendChild(defs);
  }
  const edgeLayer = createSvg("g", {});
  config.edges.forEach((edge) => {
    const [a, b, w] = edge;
    const source = byId.get(a);
    const target = byId.get(b);
    const isActive = config.activeEdge && config.activeEdge[0] === a && config.activeEdge[1] === b;
    const isPath = config.path.has(a) && config.path.has(b);
    edgeLayer.appendChild(
      createSvg("line", {
        x1: source.x,
        y1: source.y,
        x2: target.x,
        y2: target.y,
        stroke: isActive ? "#f59e0b" : isPath ? "#facc15" : "#94a3b8",
        "stroke-width": isActive || isPath ? 4 : 2.4,
        "stroke-linecap": "round",
        "marker-end": config.directed ? "url(#arrow)" : "",
      })
    );
    if (w !== undefined) {
      const label = createSvg("text", {
        x: (source.x + target.x) / 2,
        y: (source.y + target.y) / 2 - 6,
        "text-anchor": "middle",
        fill: "#475569",
        "font-size": 13,
        "font-weight": 900,
      });
      label.textContent = w;
      edgeLayer.appendChild(label);
    }
  });
  svg.appendChild(edgeLayer);
  const nodeLayer = createSvg("g", {});
  nodes.forEach((node) => {
    const group = createSvg("g", {});
    let fill = "#0f766e";
    if (config.primary.has(node.id)) fill = "#93c5fd";
    if (config.secondary.has(node.id)) fill = "#fef3c7";
    if (node.id === config.source || node.id === config.target) fill = "#16a34a";
    if (node.id === config.current) fill = "#e11d48";
    group.appendChild(createSvg("circle", { cx: node.x, cy: node.y, r: 28, fill }));
    const idText = createSvg("text", { x: node.x, y: node.y + 5, "text-anchor": "middle", fill: "#fff", "font-size": 16, "font-weight": 900 });
    idText.textContent = node.id;
    group.appendChild(idText);
    if (config.labels?.[node.id] !== undefined) {
      const labelText = createSvg("text", { x: node.x, y: node.y + 45, "text-anchor": "middle", fill: "#334155", "font-size": 12, "font-weight": 800 });
      labelText.textContent = config.labels[node.id];
      group.appendChild(labelText);
    }
    nodeLayer.appendChild(group);
  });
  svg.appendChild(nodeLayer);
  return svg;
}

function renderKmp(step) {
  const container = $("#kmpView");
  const wrap = document.createElement("div");
  wrap.className = "kmp-board";
  wrap.appendChild(renderCharRow("文本串", state.data.text, step.phase === "match" ? step.i : -1, step.matches));
  wrap.appendChild(renderCharRow("模式串", state.data.pattern, step.j > 0 ? step.j - 1 : 0, []));
  const pi = document.createElement("div");
  pi.className = "pi-row";
  state.data.pi.forEach((value, index) => {
    const cell = document.createElement("span");
    cell.textContent = `π[${index}]=${value}`;
    if (step.phase === "prefix" && index === step.i) cell.classList.add("active");
    pi.appendChild(cell);
  });
  wrap.appendChild(pi);
  container.replaceChildren(wrap);
}

function renderCharRow(title, text, activeIndex, matches) {
  const row = document.createElement("div");
  row.className = "char-row";
  const label = document.createElement("strong");
  label.textContent = title;
  row.appendChild(label);
  [...text].forEach((ch, index) => {
    const cell = document.createElement("span");
    cell.textContent = ch;
    if (index === activeIndex) cell.classList.add("active");
    if (matches.some((start) => index >= start && index < start + state.data.pattern.length)) cell.classList.add("match");
    row.appendChild(cell);
  });
  return row;
}

function renderQuick(step) {
  const container = $("#quickView");
  const maxValue = Math.max(...step.array);
  const bars = document.createElement("div");
  bars.className = "sort-board";
  step.array.forEach((value, index) => {
    const bar = document.createElement("div");
    bar.className = "sort-bar";
    bar.style.height = `${Math.max(10, (value / maxValue) * 92)}%`;
    bar.dataset.value = value;
    if (step.lo !== null && index >= step.lo && index <= step.hi) bar.classList.add("range");
    if (index === step.i || index === step.j) bar.classList.add("active");
    if (value === step.pivot && index >= (step.lo ?? 0) && index <= (step.hi ?? step.array.length - 1)) bar.classList.add("pivot");
    if (step.sorted.includes(index)) bar.classList.add("sorted");
    bars.appendChild(bar);
  });
  container.replaceChildren(bars);
}

function renderBfs(step) {
  $("#bfsView").replaceChildren(renderGraph({
    nodes: state.data.nodes,
    edges: state.data.edges,
    directed: false,
    current: step.current,
    activeEdge: step.edge,
    primary: new Set(step.visited),
    secondary: new Set(step.queue),
    path: new Set(step.order),
    source: state.data.start,
    target: null,
    labels: step.order.map((node, index) => [node, `#${index + 1}`]).reduce((acc, [node, label]) => {
      acc[node] = label;
      return acc;
    }, Array(state.data.nodes).fill("")),
  }));
}

function renderDfs(step) {
  $("#dfsView").replaceChildren(renderGraph({
    nodes: state.data.nodes,
    edges: state.data.edges,
    directed: false,
    current: step.current,
    activeEdge: step.edge,
    primary: new Set(step.visited),
    secondary: new Set(step.stack),
    path: new Set(step.order),
    source: state.data.start,
    target: null,
    labels: step.order.map((node, index) => [node, `#${index + 1}`]).reduce((acc, [node, label]) => {
      acc[node] = label;
      return acc;
    }, Array(state.data.nodes).fill("")),
  }));
}

function renderBinary(step) {
  const board = document.createElement("div");
  board.className = "linear-board";
  step.array.forEach((value, index) => {
    const cell = document.createElement("div");
    cell.className = "number-cell";
    if (index >= step.lo && index <= step.hi) cell.classList.add("range");
    if (index === step.mid) cell.classList.add("current");
    if (index === step.found) cell.classList.add("found");
    cell.innerHTML = `<strong>${value}</strong><span>${index}</span>`;
    board.appendChild(cell);
  });
  const footer = document.createElement("div");
  footer.className = "array-caption";
  footer.textContent = `target = ${step.target}`;
  $("#binaryView").replaceChildren(board, footer);
}

function renderMerge(step) {
  const container = $("#mergeView");
  const maxValue = Math.max(...step.array);
  const bars = document.createElement("div");
  bars.className = "sort-board";
  step.array.forEach((value, index) => {
    const bar = document.createElement("div");
    bar.className = "sort-bar";
    bar.style.height = `${Math.max(10, (value / maxValue) * 92)}%`;
    bar.dataset.value = value;
    if (step.range.includes(index)) bar.classList.add("range");
    if (index === step.i || index === step.j) bar.classList.add("active");
    if (index === step.write) bar.classList.add("pivot");
    bars.appendChild(bar);
  });
  container.replaceChildren(bars);
}

function renderTrie(step) {
  const width = 820;
  const height = 520;
  const levels = new Map();
  step.nodes.forEach((node) => {
    if (!levels.has(node.depth)) levels.set(node.depth, []);
    levels.get(node.depth).push(node);
  });
  const positions = new Map();
  const maxDepth = Math.max(...step.nodes.map((node) => node.depth), 1);
  levels.forEach((nodes, depth) => {
    nodes.forEach((node, index) => {
      positions.set(node.id, {
        x: ((index + 1) * width) / (nodes.length + 1),
        y: 58 + (depth * (height - 110)) / maxDepth,
      });
    });
  });

  const pathSet = new Set(step.path);
  const svg = createSvg("svg", { class: "tree-board", viewBox: `0 0 ${width} ${height}` });
  const edgeLayer = createSvg("g", {});
  step.edges.forEach(([a, b, ch]) => {
    const source = positions.get(a);
    const target = positions.get(b);
    const active = step.activeEdge && step.activeEdge[0] === a && step.activeEdge[1] === b;
    edgeLayer.appendChild(createSvg("line", {
      x1: source.x,
      y1: source.y,
      x2: target.x,
      y2: target.y,
      stroke: active || (pathSet.has(a) && pathSet.has(b)) ? "#facc15" : "#cbd5e1",
      "stroke-width": active ? 4 : 2.4,
      "stroke-linecap": "round",
    }));
    const label = createSvg("text", {
      x: (source.x + target.x) / 2,
      y: (source.y + target.y) / 2 - 8,
      "text-anchor": "middle",
      fill: "#475569",
      "font-size": 13,
      "font-weight": 900,
    });
    label.textContent = ch;
    edgeLayer.appendChild(label);
  });
  svg.appendChild(edgeLayer);

  const nodeLayer = createSvg("g", {});
  step.nodes.forEach((node) => {
    const pos = positions.get(node.id);
    let fill = node.terminal ? "#16a34a" : "#0f766e";
    if (pathSet.has(node.id)) fill = "#facc15";
    if (node.id === step.current) fill = "#e11d48";
    nodeLayer.appendChild(createSvg("circle", { cx: pos.x, cy: pos.y, r: 25, fill }));
    const text = createSvg("text", {
      x: pos.x,
      y: pos.y + 5,
      "text-anchor": "middle",
      fill: "#ffffff",
      "font-size": node.id === 0 ? 11 : 15,
      "font-weight": 900,
    });
    text.textContent = node.id === 0 ? "root" : node.char;
    nodeLayer.appendChild(text);
  });
  svg.appendChild(nodeLayer);
  const chips = document.createElement("div");
  chips.className = "items";
  state.data.words.forEach((word) => {
    const chip = document.createElement("span");
    chip.className = "item-chip";
    chip.textContent = word;
    chips.appendChild(chip);
  });
  $("#trieView").replaceChildren(svg, chips);
}

function renderFenwick(step) {
  const wrap = document.createElement("div");
  wrap.className = "fenwick-board";
  wrap.appendChild(renderIndexedRow("原数组", step.array, 0, new Set()));
  wrap.appendChild(renderIndexedRow("tree", step.tree.slice(1), 1, new Set(step.active)));
  const caption = document.createElement("div");
  caption.className = "array-caption";
  caption.textContent = `查询前缀：${state.data.prefix}，当前累计：${step.sum}`;
  wrap.appendChild(caption);
  $("#fenwickView").replaceChildren(wrap);
}

function renderIndexedRow(title, values, indexOffset, activeSet) {
  const block = document.createElement("div");
  block.className = "indexed-row";
  const label = document.createElement("strong");
  label.textContent = title;
  block.appendChild(label);
  values.forEach((value, index) => {
    const displayIndex = index + indexOffset;
    const cell = document.createElement("div");
    cell.className = "number-cell compact";
    if (activeSet.has(displayIndex)) cell.classList.add("current");
    cell.innerHTML = `<strong>${value}</strong><span>${displayIndex}</span>`;
    block.appendChild(cell);
  });
  return block;
}

function renderKruskal(step) {
  const chosen = new Set(step.chosen.map((edge) => edgeKey(edge)));
  const rejected = new Set(step.rejected.map((edge) => edgeKey(edge)));
  $("#kruskalView").replaceChildren(renderWeightedGraph({
    nodes: state.data.nodes,
    edges: state.data.edges,
    currentEdge: step.currentEdge,
    chosen,
    rejected,
  }));
}

function renderWeightedGraph(config) {
  const width = 760;
  const height = 470;
  const radius = Math.min(width, height) * 0.36;
  const cx = width / 2;
  const cy = height / 2;
  const nodes = Array.from({ length: config.nodes }, (_, id) => {
    const angle = (Math.PI * 2 * id) / config.nodes - Math.PI / 2;
    return { id, x: cx + Math.cos(angle) * radius, y: cy + Math.sin(angle) * radius };
  });
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const svg = createSvg("svg", { class: "graph-board", viewBox: `0 0 ${width} ${height}` });
  config.edges.forEach((edge) => {
    const [a, b, w] = edge;
    const source = byId.get(a);
    const target = byId.get(b);
    const current = config.currentEdge && ((config.currentEdge[0] === a && config.currentEdge[1] === b) || (config.currentEdge[0] === b && config.currentEdge[1] === a));
    const key = edgeKey(edge);
    const selected = config.chosen.has(key);
    const skipped = config.rejected.has(key);
    const stroke = current ? "#f59e0b" : selected ? "#16a34a" : skipped ? "#fda4af" : "#94a3b8";
    svg.appendChild(createSvg("line", {
      x1: source.x,
      y1: source.y,
      x2: target.x,
      y2: target.y,
      stroke,
      "stroke-width": current || selected ? 4.5 : 2.4,
      "stroke-linecap": "round",
    }));
    const label = createSvg("text", {
      x: (source.x + target.x) / 2,
      y: (source.y + target.y) / 2 - 7,
      "text-anchor": "middle",
      fill: "#475569",
      "font-size": 13,
      "font-weight": 900,
    });
    label.textContent = w;
    svg.appendChild(label);
  });
  nodes.forEach((node) => {
    svg.appendChild(createSvg("circle", { cx: node.x, cy: node.y, r: 28, fill: "#0f766e" }));
    const text = createSvg("text", { x: node.x, y: node.y + 5, "text-anchor": "middle", fill: "#fff", "font-size": 16, "font-weight": 900 });
    text.textContent = node.id;
    svg.appendChild(text);
  });
  return svg;
}

function edgeKey(edge) {
  const a = Math.min(edge[0], edge[1]);
  const b = Math.max(edge[0], edge[1]);
  return `${a}-${b}`;
}

function renderSieve(step) {
  const board = document.createElement("div");
  board.className = "sieve-board";
  const marked = new Set(step.marked);
  for (let value = 0; value <= step.n; value += 1) {
    const cell = document.createElement("div");
    cell.className = "number-cell compact";
    cell.textContent = value;
    if (step.status[value] === 1) cell.classList.add("found");
    if (step.status[value] === -1) cell.classList.add("muted");
    if (marked.has(value)) cell.classList.add("range");
    if (value === step.current) cell.classList.add("current");
    board.appendChild(cell);
  }
  $("#sieveView").replaceChildren(board);
}

function createSvg(tag, attrs) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
  return el;
}

function compactState(step) {
  if (isConceptAlgo(state.algo)) {
    return {
      mode: "concept",
      algorithm: state.data.item.name,
      category: state.data.item.category,
      phase: step.phase,
      phaseIndex: step.phaseIndex + 1,
      type: step.type,
      active: step.active,
    };
  }
  if (state.algo === "astar") {
    return {
      current: step.current,
      openSetSize: step.openSet.length,
      closedSetSize: step.closedSet.length,
      pathLength: step.path.length,
    };
  }
  if (state.algo === "knapsack") {
    return {
      item: step.item,
      capacity: step.capacity,
      bestValue: step.table[step.i][step.capacity],
    };
  }
  if (state.algo === "dijkstra") {
    return {
      current: step.current,
      frontier: step.frontier,
      visited: step.visited,
      edge: step.edge,
      path: step.path,
      dist: step.dist,
    };
  }
  if (state.algo === "topo") {
    return {
      current: step.current,
      queue: step.queue,
      order: step.order,
      edge: step.edge,
      indegree: step.indegree,
    };
  }
  if (state.algo === "kmp") {
    return {
      phase: step.phase,
      i: step.i,
      j: step.j,
      pi: step.pi,
      matches: step.matches,
    };
  }
  if (state.algo === "quick") {
    return {
      array: step.array,
      lo: step.lo,
      hi: step.hi,
      i: step.i,
      j: step.j,
      pivot: step.pivot,
    };
  }
  if (state.algo === "bfs") {
    return {
      current: step.current,
      queue: step.queue,
      visited: step.visited,
      edge: step.edge,
      order: step.order,
    };
  }
  if (state.algo === "dfs") {
    return {
      current: step.current,
      stack: step.stack,
      visited: step.visited,
      edge: step.edge,
      order: step.order,
    };
  }
  if (state.algo === "binary") {
    return {
      target: step.target,
      lo: step.lo,
      hi: step.hi,
      mid: step.mid,
      found: step.found,
    };
  }
  if (state.algo === "merge") {
    return {
      array: step.array,
      lo: step.lo,
      hi: step.hi,
      mid: step.mid,
      compare: [step.i, step.j],
      write: step.write,
    };
  }
  if (state.algo === "trie") {
    return {
      phase: step.phase,
      current: step.current,
      activeEdge: step.activeEdge,
      path: step.path,
      nodeCount: step.nodes.length,
      query: state.data.query,
      found: state.data.found,
    };
  }
  if (state.algo === "fenwick") {
    return {
      phase: step.phase,
      index: step.index,
      active: step.active,
      tree: step.tree,
      sum: step.sum,
    };
  }
  if (state.algo === "kruskal") {
    return {
      currentEdge: step.currentEdge,
      chosen: step.chosen,
      rejected: step.rejected,
      parent: step.parent,
      weight: step.weight,
    };
  }
  if (state.algo === "sieve") {
    return {
      current: step.current,
      marked: step.marked,
      primes: step.primes,
    };
  }
  return {
    pair: step.pair,
    parent: step.parent,
    rank: step.rank,
  };
}

applyInitialTheme();
applyInitialCodeLang();
renderDashboard();
renderShortcutTabs();
renderRoutes();
renderSavedCases();
applyMeta();
generate();
