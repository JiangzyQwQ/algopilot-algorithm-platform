from __future__ import annotations

import os
import re
import json
import subprocess
import sys
import tempfile
from functools import lru_cache
from pathlib import Path
from textwrap import dedent
from typing import Any, Dict, List, Optional


DEFAULT_MODEL = os.getenv("CODE_ASSISTANT_MODEL", "").strip()
LORA_ADAPTER = os.getenv("CODE_ASSISTANT_LORA", "").strip()
PROJECT_ROOT = Path(__file__).resolve().parents[1]
KNOWLEDGE_PATH = PROJECT_ROOT / "data" / "assistant_knowledge.json"


def model_status() -> Dict[str, str]:
    if DEFAULT_MODEL and LORA_ADAPTER:
        return {
            "mode": "lora",
            "label": f"LoRA 算法微调模式：{DEFAULT_MODEL}",
            "detail": f"已配置 LoRA Adapter：{LORA_ADAPTER}；加载失败时自动回退到规则/RAG 模式。",
        }
    if DEFAULT_MODEL:
        return {
            "mode": "local-llm",
            "label": f"本地开源模型模式：{DEFAULT_MODEL}",
            "detail": "通过 Transformers 加载本地或 Hugging Face 模型；加载失败时自动回退到规则/RAG 模式。",
        }
    return {
        "mode": "rules",
        "label": "规则兜底模式",
        "detail": "未设置 CODE_ASSISTANT_MODEL，当前使用题型识别、知识库检索、算法模板和静态检查规则。",
    }


@lru_cache(maxsize=1)
def load_pipeline():
    if not DEFAULT_MODEL:
        return None
    try:
        from transformers import AutoModelForCausalLM, AutoTokenizer, pipeline

        tokenizer = AutoTokenizer.from_pretrained(DEFAULT_MODEL, trust_remote_code=True)
        model = AutoModelForCausalLM.from_pretrained(
            DEFAULT_MODEL,
            device_map="auto",
            trust_remote_code=True,
        )
        if LORA_ADAPTER:
            try:
                from peft import PeftModel
            except Exception as exc:
                print(f"LoRA 适配器已配置但 peft 不可用，已切换到规则模板模式：{exc}")
                return None
            model = PeftModel.from_pretrained(model, LORA_ADAPTER)
        return pipeline("text-generation", model=model, tokenizer=tokenizer, max_new_tokens=1400)
    except Exception as exc:
        print(f"模型加载失败，已切换到规则模板模式：{exc}")
        return None


def call_model(prompt: str) -> Optional[str]:
    generator = load_pipeline()
    if generator is None:
        return None
    result = generator(prompt, do_sample=True, temperature=0.35, top_p=0.9)
    text = result[0]["generated_text"]
    return text[len(prompt) :].strip() if text.startswith(prompt) else text.strip()


def solve_problem(problem: str, difficulty: str = "中等", problem_type: str = "自动识别") -> Dict[str, Any]:
    problem = problem.strip()
    if not problem:
        return {"mode": model_status()["mode"], "content": "请输入算法题目描述。", "sections": {}}

    classification = classify_problem(problem, problem_type)
    contexts = retrieve_context(problem, classification["type"])
    prompt = build_solution_prompt(problem, difficulty, classification, contexts)
    model_answer = call_model(prompt)
    if model_answer:
        mode = "lora" if LORA_ADAPTER else "local-llm"
        return {
            "mode": mode,
            "content": model_answer,
            "sections": {"raw": model_answer},
            "classification": classification,
            "retrieved": contexts,
        }
    sections = build_solution_sections(problem, difficulty, classification, contexts)
    return {
        "mode": "rules",
        "content": sections_to_markdown(sections),
        "sections": sections,
        "classification": classification,
        "retrieved": contexts,
    }


def fallback_solution(problem: str, difficulty: str, problem_type: str) -> str:
    classification = classify_problem(problem, problem_type)
    contexts = retrieve_context(problem, classification["type"])
    return sections_to_markdown(build_solution_sections(problem, difficulty, classification, contexts))


def infer_problem_type(lower: str, selected: str) -> str:
    return classify_problem(lower, selected)["type"]


PROBLEM_TYPE_SIGNALS = {
    "图论最短路": ["最短", "路径", "距离", "边权", "源点", "终点", "dijkstra", "shortest", "path", "network delay"],
    "动态规划": ["背包", "容量", "价值", "状态", "转移", "子序列", "最优", "方案数", "weight", "value", "dp"],
    "字符串": ["字符串", "子串", "前缀", "后缀", "匹配", "回文", "pattern", "substring", "prefix"],
    "并查集": ["连通", "合并", "集合", "祖先", "省份", "朋友圈", "union", "connected", "find"],
    "数组与排序": ["数组", "排序", "第 k", "双指针", "滑动窗口", "nums", "array", "sort", "two sum"],
    "通用算法设计": ["搜索", "递归", "模拟", "枚举", "贪心", "二分", "数据结构"],
}


def classify_problem(problem: str, selected: str = "自动识别") -> Dict[str, Any]:
    if selected and selected != "自动识别":
        return {"type": selected, "confidence": 1.0, "signals": ["用户指定题型"], "scores": {selected: 1.0}}

    lower = problem.lower()
    scores: Dict[str, int] = {}
    matched: Dict[str, List[str]] = {}
    for problem_type, words in PROBLEM_TYPE_SIGNALS.items():
        hits = [word for word in words if word.lower() in lower]
        scores[problem_type] = len(hits)
        matched[problem_type] = hits

    best_type = max(scores, key=scores.get)
    total = sum(scores.values())
    if scores[best_type] == 0:
        best_type = "通用算法设计"
        confidence = 0.35
        signals = ["未命中强特征，建议人工确认约束和输入输出"]
    else:
        confidence = min(0.96, 0.45 + scores[best_type] / max(total, 1) * 0.5)
        signals = matched[best_type][:6]

    normalized_scores = {key: round(value / max(total, 1), 2) for key, value in scores.items()}
    return {
        "type": best_type,
        "confidence": round(confidence, 2),
        "signals": signals,
        "scores": normalized_scores,
    }


@lru_cache(maxsize=1)
def load_knowledge_base() -> List[Dict[str, Any]]:
    if KNOWLEDGE_PATH.exists():
        try:
            with KNOWLEDGE_PATH.open("r", encoding="utf-8") as file:
                data = json.load(file)
            return data if isinstance(data, list) else []
        except Exception as exc:
            print(f"知识库读取失败，使用内置知识片段：{exc}")
    return [
        {
            "title": key,
            "type": key,
            "keywords": PROBLEM_TYPE_SIGNALS.get(key, []),
            "summary": value["idea"],
            "pitfalls": ["确认输入规模", "确认边界情况", "避免复杂度超限"],
            "complexity": f"{value['time']} / {value['space']}",
        }
        for key, value in SOLUTION_STRATEGIES.items()
    ]


def retrieve_context(problem: str, problem_type: str, limit: int = 3) -> List[Dict[str, Any]]:
    lower = problem.lower()
    contexts = []
    for item in load_knowledge_base():
        keywords = [str(word).lower() for word in item.get("keywords", [])]
        score = sum(2 for word in keywords if word and word in lower)
        if item.get("type") == problem_type:
            score += 3
        if str(item.get("title", "")).lower() in lower:
            score += 2
        if score > 0:
            contexts.append((score, item))
    contexts.sort(key=lambda pair: pair[0], reverse=True)
    return [item for _, item in contexts[:limit]]


def format_contexts(contexts: List[Dict[str, Any]]) -> str:
    if not contexts:
        return "- 暂未检索到高相关知识片段。"
    lines = []
    for item in contexts:
        pitfalls = "；".join(item.get("pitfalls", [])[:3]) or "暂无"
        lines.append(
            f"- {item.get('title', '算法知识')}：{item.get('summary', '')} "
            f"复杂度参考：{item.get('complexity', '需结合实现分析')}。易错点：{pitfalls}。"
        )
    return "\n".join(lines)


def build_solution_prompt(
    problem: str,
    difficulty: str,
    classification: Dict[str, Any],
    contexts: List[Dict[str, Any]],
) -> str:
    return dedent(
        f"""
        你是算法竞赛教练和代码面试辅导老师。请根据题目生成结构化题解。
        难度：{difficulty}
        题型识别：{classification['type']}，置信度 {classification['confidence']}

        检索到的算法知识：
        {format_contexts(contexts)}

        输出必须包含：
        1. 题意理解
        2. 核心思路
        3. 算法步骤
        4. 正确性说明
        5. 时间复杂度
        6. 空间复杂度
        7. 边界情况
        8. C++ 参考代码
        9. Python 参考代码

        代码要求：
        - 代码必须格式化，不要压成一行
        - 变量命名清晰
        - 注释只写关键步骤
        - 不要编造题目没有给出的输入输出格式
        - 若输入输出格式未知，写成函数式模板

        题目：
        {problem}
        """
    ).strip()


def build_solution_sections(
    problem: str,
    difficulty: str,
    classification: Dict[str, Any],
    contexts: List[Dict[str, Any]],
) -> Dict[str, str]:
    inferred = classification["type"]
    strategy = SOLUTION_STRATEGIES.get(inferred, SOLUTION_STRATEGIES["通用算法设计"])
    signal_text = "、".join(classification.get("signals", [])) or "未命中明显关键词"
    knowledge = format_contexts(contexts)
    return {
        "题意理解": (
            f"当前题目被识别为 **{inferred}**，置信度约 {classification['confidence']}。"
            f"主要依据：{signal_text}。建议先把输入抽象成对应的数据结构，再确认答案定义。"
        ),
        "检索增强": knowledge,
        "核心思路": strategy["idea"],
        "算法步骤": strategy["steps"],
        "正确性说明": strategy["proof"],
        "复杂度分析": f"- 时间复杂度：{strategy['time']}\n- 空间复杂度：{strategy['space']}",
        "边界情况": (
            "- 空输入或最小规模输入。\n"
            "- 重复元素、不可达状态、无解状态。\n"
            "- 最大规模数据下是否会超时或溢出。\n"
            "- 题目如果存在取模、负数或 1-based 编号，需要单独处理。"
        ),
        "C++ 参考代码": f"```cpp\n{strategy['cpp']}\n```",
        "Python 参考代码": f"```python\n{strategy['python']}\n```",
        "优化说明": (
            "> 当前处于规则/RAG 兜底模式。配置 `CODE_ASSISTANT_MODEL` 可使用本地开源模型；"
            "同时配置 `CODE_ASSISTANT_LORA` 可加载算法题解 LoRA Adapter。"
        ),
    }


def sections_to_markdown(sections: Dict[str, str]) -> str:
    return "\n\n".join(f"## {title}\n\n{body}" for title, body in sections.items())


def compare_solution(problem: str, difficulty: str = "中等", problem_type: str = "自动识别") -> Dict[str, Any]:
    problem = problem.strip()
    if not problem:
        return {"mode": model_status()["mode"], "content": "请输入算法题目描述。"}
    classification = classify_problem(problem, problem_type)
    contexts = retrieve_context(problem, classification["type"])
    base_type = problem_type if problem_type and problem_type != "自动识别" else "通用算法设计"
    base_sections = build_solution_sections(
        problem,
        difficulty,
        {"type": base_type, "confidence": 0.4, "signals": ["未启用题型识别"], "scores": {}},
        [],
    )
    enhanced_sections = build_solution_sections(problem, difficulty, classification, contexts)
    model_configured = bool(DEFAULT_MODEL)
    model_note = (
        "已配置本地模型，生成/审查时会尝试加载；若失败自动回退。"
        if model_configured
        else "本地模型未配置，本次展示规则/RAG 增强对比。"
    )
    content = dedent(
        f"""
        ## 对比结论

        - 基础模板：按 `{base_type}` 输出，适合兜底但个性化不足。
        - 增强模板：题型识别为 `{classification['type']}`，置信度 {classification['confidence']}，并引入 {len(contexts)} 条知识库片段。
        - 模型状态：{model_note}

        ## 基础模板摘要

        {base_sections['核心思路']}

        ## RAG + 题型识别增强摘要

        {enhanced_sections['检索增强']}

        {enhanced_sections['核心思路']}
        """
    ).strip()
    return {
        "mode": model_status()["mode"],
        "content": content,
        "classification": classification,
        "retrieved": contexts,
        "modelAvailable": model_configured,
        "loraConfigured": bool(LORA_ADAPTER),
    }


SOLUTION_STRATEGIES = {
    "图论最短路": {
        "idea": "将状态建成图。若边权相同，使用 BFS；若边权非负，使用 Dijkstra；若可能存在负权边，需要改用 Bellman-Ford 或 SPFA。",
        "steps": "1. 建图并初始化距离数组。\n2. 将源点距离设为 0。\n3. 每次取出当前距离最小的节点。\n4. 枚举邻边并尝试松弛。\n5. 返回目标点距离或不可达标记。",
        "proof": "Dijkstra 在非负权图中，每次取出的最小距离节点不可能再被更短路径更新，因此该节点距离被永久确定。所有可达节点按该规则处理后，目标距离即最短路。",
        "time": "BFS 为 O(V+E)，堆优化 Dijkstra 为 O((V+E)logV)",
        "space": "O(V+E)",
        "cpp": """#include <bits/stdc++.h>
using namespace std;

vector<int> shortestPath(int n, vector<vector<pair<int,int>>>& graph, int source) {
    const int INF = 1e9;
    vector<int> dist(n, INF);
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<pair<int,int>>> pq;
    dist[source] = 0;
    pq.push({0, source});
    while (!pq.empty()) {
        auto [d, u] = pq.top();
        pq.pop();
        if (d != dist[u]) continue;
        for (auto [v, w] : graph[u]) {
            if (dist[v] > d + w) {
                dist[v] = d + w;
                pq.push({dist[v], v});
            }
        }
    }
    return dist;
}""",
        "python": """from heapq import heappop, heappush

def shortest_path(graph, source):
    n = len(graph)
    inf = 10 ** 18
    dist = [inf] * n
    dist[source] = 0
    heap = [(0, source)]
    while heap:
        d, u = heappop(heap)
        if d != dist[u]:
            continue
        for v, w in graph[u]:
            if dist[v] > d + w:
                dist[v] = d + w
                heappush(heap, (dist[v], v))
    return dist""",
    },
    "动态规划": {
        "idea": "定义状态表示子问题答案，再根据选择关系写出转移。背包类问题通常用容量维度从大到小滚动更新，避免同一物品重复使用。",
        "steps": "1. 明确状态 dp 的含义。\n2. 初始化边界状态。\n3. 按依赖顺序枚举元素和状态。\n4. 根据选/不选或其他决策更新答案。\n5. 返回目标状态。",
        "proof": "每个状态只依赖规模更小或顺序更早的状态，转移枚举了所有合法选择，因此通过归纳可知 dp 保存对应子问题最优值。",
        "time": "通常为 O(状态数 * 转移数)",
        "space": "可按依赖关系从二维优化到一维",
        "cpp": """#include <bits/stdc++.h>
using namespace std;

int knapsack(vector<int>& weight, vector<int>& value, int capacity) {
    vector<int> dp(capacity + 1, 0);
    for (int i = 0; i < (int)weight.size(); ++i) {
        for (int c = capacity; c >= weight[i]; --c) {
            dp[c] = max(dp[c], dp[c - weight[i]] + value[i]);
        }
    }
    return dp[capacity];
}""",
        "python": """def knapsack(weights, values, capacity):
    dp = [0] * (capacity + 1)
    for weight, value in zip(weights, values):
        for c in range(capacity, weight - 1, -1):
            dp[c] = max(dp[c], dp[c - weight] + value)
    return dp[capacity]""",
    },
    "字符串": {
        "idea": "将字符比较过程结构化。单模式匹配可用 KMP，通过前缀函数在失配时复用已匹配信息，避免重复扫描。",
        "steps": "1. 构造模式串前缀函数。\n2. 扫描文本串。\n3. 当前字符匹配则推进指针。\n4. 失配时按照前缀函数回退。\n5. 模式串完整匹配时记录答案。",
        "proof": "前缀函数保存了当前前缀可复用的最长 border，失配回退不会漏掉任何可能匹配位置，同时每个指针总移动次数线性受限。",
        "time": "O(n+m)",
        "space": "O(m)",
        "cpp": """#include <bits/stdc++.h>
using namespace std;

vector<int> kmpSearch(const string& text, const string& pattern) {
    int m = pattern.size();
    vector<int> pi(m), ans;
    for (int i = 1, j = 0; i < m; ++i) {
        while (j && pattern[i] != pattern[j]) j = pi[j - 1];
        if (pattern[i] == pattern[j]) ++j;
        pi[i] = j;
    }
    for (int i = 0, j = 0; i < (int)text.size(); ++i) {
        while (j && text[i] != pattern[j]) j = pi[j - 1];
        if (text[i] == pattern[j]) ++j;
        if (j == m) {
            ans.push_back(i - m + 1);
            j = pi[j - 1];
        }
    }
    return ans;
}""",
        "python": """def kmp_search(text, pattern):
    pi = [0] * len(pattern)
    j = 0
    for i in range(1, len(pattern)):
        while j and pattern[i] != pattern[j]:
            j = pi[j - 1]
        if pattern[i] == pattern[j]:
            j += 1
        pi[i] = j
    ans = []
    j = 0
    for i, ch in enumerate(text):
        while j and ch != pattern[j]:
            j = pi[j - 1]
        if ch == pattern[j]:
            j += 1
        if j == len(pattern):
            ans.append(i - len(pattern) + 1)
            j = pi[j - 1]
    return ans""",
    },
    "并查集": {
        "idea": "用 parent 数组维护集合代表元，路径压缩降低 find 成本，按秩/大小合并保持树高较小。",
        "steps": "1. 初始化每个节点自成集合。\n2. 对每条关系查找两个根。\n3. 根不同则合并。\n4. 根相同则说明已经连通。\n5. 根据根数量或连通性输出答案。",
        "proof": "每次 union 都只合并两个不同集合，find 返回路径压缩后的代表元，因此任意两个节点根相同当且仅当它们处于同一连通块。",
        "time": "均摊近似 O(alpha(n))",
        "space": "O(n)",
        "cpp": """#include <bits/stdc++.h>
using namespace std;

struct DSU {
    vector<int> parent, size;
    DSU(int n) : parent(n), size(n, 1) {
        iota(parent.begin(), parent.end(), 0);
    }
    int find(int x) {
        return parent[x] == x ? x : parent[x] = find(parent[x]);
    }
    bool unite(int a, int b) {
        int ra = find(a), rb = find(b);
        if (ra == rb) return false;
        if (size[ra] < size[rb]) swap(ra, rb);
        parent[rb] = ra;
        size[ra] += size[rb];
        return true;
    }
};""",
        "python": """class DSU:
    def __init__(self, n):
        self.parent = list(range(n))
        self.size = [1] * n

    def find(self, x):
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])
        return self.parent[x]

    def union(self, a, b):
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        if self.size[ra] < self.size[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        self.size[ra] += self.size[rb]
        return True""",
    },
    "数组与排序": {
        "idea": "根据题目目标选择排序、双指针、哈希表或二分。若需要有序性，先排序再维护候选区间；若需要快速查找，优先哈希。",
        "steps": "1. 分析数组是否需要保持原顺序。\n2. 选择排序/双指针/哈希/二分策略。\n3. 维护候选区间或映射关系。\n4. 更新答案。\n5. 检查重复元素和边界。",
        "proof": "排序或哈希结构保留了题目所需的比较/查找信息，每一步都按不变量缩小候选集合，最终覆盖所有可能答案。",
        "time": "排序常为 O(n log n)，哈希/双指针常为 O(n)",
        "space": "O(1) 到 O(n)",
        "cpp": """#include <bits/stdc++.h>
using namespace std;

vector<int> sortArray(vector<int> nums) {
    sort(nums.begin(), nums.end());
    return nums;
}""",
        "python": """def sort_array(nums):
    return sorted(nums)""",
    },
    "通用算法设计": {
        "idea": "先抽象输入、答案和约束，再判断是否具有单调性、最优子结构、图结构或可合并区间，从而选择二分、动态规划、搜索或数据结构维护。",
        "steps": "1. 明确输入输出和约束。\n2. 写出暴力解，确认正确性。\n3. 找可优化的结构。\n4. 设计状态、转移或维护结构。\n5. 用样例和边界测试验证。",
        "proof": "从暴力枚举的完整搜索空间出发，通过不变量或状态定义证明优化没有遗漏合法解，也不会引入非法解。",
        "time": "取决于选择的算法结构",
        "space": "取决于辅助状态或数据结构",
        "cpp": """#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: 根据题意补充输入、状态定义和核心逻辑。
    return 0;
}""",
        "python": """def solve():
    # TODO: 根据题意补充输入、状态定义和核心逻辑。
    pass""",
    },
}


def review_code(code: str, language: str = "Python") -> Dict[str, Any]:
    code = code.strip()
    if not code:
        return {"mode": model_status()["mode"], "content": "请输入需要检查的代码。", "ruleFindings": []}

    rule_result = analyze_code_rules(code, language)
    contexts = retrieve_context(code, "通用算法设计", limit=2)
    prompt = build_review_prompt(code, language, rule_result, contexts)
    model_answer = call_model(prompt)
    if model_answer:
        mode = "lora" if LORA_ADAPTER else "local-llm"
        content = (
            "## 规则扫描结果\n\n"
            f"{format_bullets(rule_result['warnings'])}\n\n"
            "## 模型审查补充\n\n"
            f"{model_answer}"
        )
        return {"mode": mode, "content": content, "ruleFindings": rule_result}
    return {"mode": "rules", "content": fallback_review(code, language), "ruleFindings": rule_result}


def build_review_prompt(
    code: str,
    language: str,
    rule_result: Dict[str, Any],
    contexts: List[Dict[str, Any]],
) -> str:
    return dedent(
        f"""
        你是面向算法题和课程项目的代码审查助手。请审查下面的 {language} 代码。

        静态规则初筛：
        - 潜在风险：{"；".join(rule_result["warnings"])}
        - 可读性建议：{"；".join(rule_result["suggestions"])}
        - 复杂度初判：{rule_result["complexity"]}

        可参考的算法知识：
        {format_contexts(contexts)}

        输出：
        1. 潜在 bug
        2. 边界条件问题
        3. 时间复杂度和空间复杂度
        4. 可读性建议
        5. 修改后的参考代码

        要求代码格式化，不要集中在一行。

        代码：
        ```{language}
        {code}
        ```
        """
    ).strip()


def fallback_review(code: str, language: str) -> str:
    result = analyze_code_rules(code, language)
    warnings = result["warnings"]
    suggestions = result["suggestions"]
    complexity = result["complexity"]
    return dedent(
        f"""
        ## 潜在 bug

        {format_bullets(warnings)}

        ## 边界条件

        - 空输入 / 单元素输入。
        - 重复元素、不可达状态、无解状态。
        - 最大规模数据下的时间开销和内存占用。
        - C++ 注意整数溢出；Python 注意递归深度。

        ## 复杂度判断

        {complexity}

        ## 可读性建议

        {format_bullets(suggestions)}

        ## 修改方向

        - 为关键变量使用语义化命名。
        - 为复杂状态转移增加一行说明。
        - 把魔法数提取成常量。
        - 增加边界样例作为测试。

        > 当前处于规则/RAG 兜底模式。设置 `CODE_ASSISTANT_MODEL` 后可切换为本地开源 LLM 审查。
        """
    ).strip()


def analyze_code_rules(code: str, language: str) -> Dict[str, Any]:
    warnings = []
    suggestions = []
    complexity = infer_complexity(code)

    if language == "Python":
        if re.search(r"for\s+\w+\s+in\s+range\(\s*len\(", code):
            suggestions.append("按下标遍历列表时可以考虑 `enumerate`，减少索引错误。")
        if "except:" in code:
            warnings.append("存在裸 `except:`，可能吞掉真实错误，建议捕获具体异常类型。")
        if "sys.setrecursionlimit" not in code and re.search(r"def\s+dfs|def\s+solve", code) and "recursion" in code.lower():
            warnings.append("递归深度较大时可能触发 RecursionError，需要设置递归深度或改成迭代。")
        if re.search(r"\[[^\]]+\s*\+\s*1\]", code):
            warnings.append("发现下标加一访问，建议确认边界是否可能越界。")
        if re.search(r"def\s+\w+\([^)]*=\s*\[\s*\]", code):
            warnings.append("函数参数使用可变默认值 `[]`，多次调用之间可能共享状态。")
        if ".pop(0)" in code:
            suggestions.append("队列频繁 `pop(0)` 会导致 O(n) 移动，建议使用 `collections.deque`。")
        if re.search(r"for[\s\S]{0,120}\.sort\(", code):
            warnings.append("循环内部排序可能把复杂度放大到 O(n^2 log n)，建议确认是否可以预排序或用堆维护。")
        if "/" in code and "ZeroDivisionError" not in code:
            suggestions.append("存在除法运算，若除数来自输入，需要检查是否可能为 0。")
    else:
        if re.search(r"\bint\b", code) and any(token in code for token in ["1e9", "1000000000", "dist", "sum", "ans +="]):
            warnings.append("存在 `int` 与大数/累加场景，建议检查溢出风险，必要时改用 `long long`。")
        if "vector" in code and re.search(r"\[[^\]]+\s*\+\s*1\]", code):
            warnings.append("发现数组/容器下标加一访问，建议确认 `i + 1 < n`。")
        if "while" in code and "break" not in code and "--" not in code and "++" not in code:
            warnings.append("循环中没有明显退出或变量推进，可能存在死循环风险。")
        if "priority_queue" in code and "greater<" not in code and any(word in code.lower() for word in ["dijkstra", "dist", "shortest"]):
            warnings.append("C++ `priority_queue` 默认是大根堆；最短路通常需要 `greater<>` 或取负距离。")
        if re.search(r"vector<[^>]+>\s+\w+\(\s*n\s*\)", code) and re.search(r"\[[^\]]*n[^\]]*\]", code):
            warnings.append("疑似访问下标 n，`vector(n)` 的合法下标是 0 到 n-1。")
        if "size_t" in code and re.search(r"\w+\s*-\s*1", code):
            warnings.append("无符号整数做减法可能下溢，空容器时尤其需要注意。")

    if "while True" in code and "break" not in code:
        warnings.append("存在 `while True` 且没有明显 `break`，可能导致死循环。")
    if not warnings:
        warnings.append("未发现明显高风险 bug，但仍建议用空输入、单元素、重复值、最大规模数据测试。")
    if not suggestions:
        suggestions.append("建议把输入解析、核心算法和输出逻辑拆开，便于调试和复用。")
    return {"warnings": warnings, "suggestions": suggestions, "complexity": complexity}


def test_python_code(code: str, stdin: str = "", timeout: float = 2.0) -> Dict[str, Any]:
    code = code.strip()
    if not code:
        return {"mode": "rules", "content": "请输入需要运行的 Python 代码。", "ok": False}
    timeout = max(0.5, min(float(timeout), 5.0))
    with tempfile.TemporaryDirectory(prefix="algopilot_run_") as temp_dir:
        script = Path(temp_dir) / "main.py"
        script.write_text(code, encoding="utf-8")
        try:
            result = subprocess.run(
                [sys.executable, "-I", str(script)],
                input=stdin,
                capture_output=True,
                text=True,
                timeout=timeout,
                cwd=temp_dir,
                check=False,
            )
            content = dedent(
                f"""
                ## 运行结果

                - 返回码：{result.returncode}
                - 超时限制：{timeout:.1f}s

                ## 标准输出

                ```text
                {result.stdout or "(无输出)"}
                ```

                ## 标准错误

                ```text
                {result.stderr or "(无错误)"}
                ```
                """
            ).strip()
            return {
                "mode": "rules",
                "content": content,
                "ok": result.returncode == 0,
                "stdout": result.stdout,
                "stderr": result.stderr,
                "returncode": result.returncode,
            }
        except subprocess.TimeoutExpired as exc:
            return {
                "mode": "rules",
                "content": f"代码运行超过 {timeout:.1f}s，已终止。请检查死循环或复杂度问题。",
                "ok": False,
                "stdout": exc.stdout or "",
                "stderr": exc.stderr or "",
                "timeout": True,
            }


def infer_complexity(code: str) -> str:
    loop_count = len(re.findall(r"\bfor\b|\bwhile\b", code))
    nested = bool(re.search(r"(for|while)[\s\S]{0,160}(for|while)", code))
    if nested:
        return "检测到嵌套循环，常见时间复杂度可能为 O(n^2) 或 O(n*m)，需要结合循环范围确认。"
    if loop_count:
        return "检测到单层循环，常见时间复杂度可能为 O(n)。若循环内有堆、排序、哈希等操作，需要额外计入。"
    return "未检测到明显循环，复杂度可能为 O(1) 或隐藏在函数调用中，需要结合调用函数确认。"


def format_bullets(items) -> str:
    return "\n".join(f"- {item}" for item in items)
