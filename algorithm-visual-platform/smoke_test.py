from app import app


def post_json(client, path, payload):
    response = client.post(path, json=payload)
    assert response.status_code == 200, (path, response.status_code, response.get_data(as_text=True))
    data = response.get_json()
    assert data and data.get("steps"), f"{path} did not return steps"
    return data


def main():
    with app.test_client() as client:
        health = client.get("/api/health")
        assert health.status_code == 200
        assert health.get_json()["assistant"]["mode"] in {"rules", "local-llm", "lora"}

        assistant_status = client.get("/api/assistant/status")
        assert assistant_status.status_code == 200

        solve = client.post(
            "/api/assistant/solve",
            json={
                "problem": "给定非负权有向图，求源点到终点最短路。",
                "difficulty": "中等",
                "problemType": "图论最短路",
            },
        )
        assert solve.status_code == 200
        assert "C++" in solve.get_json()["content"]
        assert "Python" in solve.get_json()["content"]
        assert solve.get_json()["classification"]["type"] == "图论最短路"

        classify = client.post(
            "/api/assistant/classify",
            json={"problem": "给定容量、重量和价值，求最大价值。", "problemType": "自动识别"},
        )
        assert classify.status_code == 200
        assert classify.get_json()["type"] == "动态规划"

        compare = client.post(
            "/api/assistant/compare",
            json={"problem": "给定字符串和模式串，查找匹配位置。", "difficulty": "中等", "problemType": "自动识别"},
        )
        assert compare.status_code == 200
        assert "RAG" in compare.get_json()["content"]

        review = client.post(
            "/api/assistant/review",
            json={"language": "Python", "code": "while True:\n    x = 1"},
        )
        assert review.status_code == 200
        assert "潜在" in review.get_json()["content"]

        run_python = client.post(
            "/api/assistant/test-python",
            json={"code": "print(input()[::-1])", "stdin": "abc\n"},
        )
        assert run_python.status_code == 200
        assert "cba" in run_python.get_json()["stdout"]

        astar = post_json(client, "/api/astar", {"size": 8, "obstacleRatio": 0.12, "seed": 2})
        assert astar["size"] == 8
        assert astar["steps"][-1]["type"] in {"done", "failed"}

        custom_astar = post_json(
            client,
            "/api/astar",
            {
                "size": 6,
                "start": [0, 0],
                "goal": [5, 5],
                "walls": [[1, 0], [1, 1], [1, 2], [3, 3]],
            },
        )
        assert custom_astar["start"] == [0, 0]
        assert custom_astar["goal"] == [5, 5]
        assert [1, 1] in custom_astar["walls"]

        knapsack = post_json(client, "/api/knapsack", {"count": 4, "capacity": 8, "seed": 4})
        assert knapsack["bestValue"] >= 0

        custom_knapsack = post_json(
            client,
            "/api/knapsack",
            {"capacity": 7, "items": [{"name": "A", "weight": 2, "value": 6}, {"name": "B", "weight": 3, "value": 10}]},
        )
        assert custom_knapsack["items"][0]["name"] == "A"
        assert custom_knapsack["bestValue"] == 16

        union = post_json(client, "/api/union-find", {"nodes": 6, "seed": 5})
        assert len(union["steps"]) >= 2

        custom_union = post_json(client, "/api/union-find", {"nodes": 5, "pairs": [[0, 1], [1, 2], [3, 4]]})
        assert custom_union["pairs"] == [[0, 1], [1, 2], [3, 4]]

        dijkstra = post_json(client, "/api/dijkstra", {"nodes": 5, "source": 0, "target": 4, "edges": [[0, 1, 2], [1, 4, 3], [0, 2, 9]]})
        assert dijkstra["distance"] == 5

        topo = post_json(client, "/api/toposort", {"nodes": 4, "edges": [[0, 2], [1, 2], [2, 3]]})
        assert topo["order"][-1] == 3

        kmp = post_json(client, "/api/kmp", {"text": "ababcabcabababd", "pattern": "ababd"})
        assert kmp["matches"] == [10]

        quick = post_json(client, "/api/quicksort", {"array": [5, 2, 9, 1, 3]})
        assert quick["array"] == [1, 2, 3, 5, 9]

        bfs = post_json(client, "/api/bfs", {"nodes": 5, "start": 0, "edges": [[0, 1], [0, 2], [1, 3], [2, 4]]})
        assert bfs["order"][0] == 0

        dfs = post_json(client, "/api/dfs", {"nodes": 5, "start": 0, "edges": [[0, 1], [0, 2], [1, 3], [2, 4]]})
        assert dfs["order"][0] == 0

        binary = post_json(client, "/api/binary-search", {"array": [1, 3, 5, 7, 9], "target": 7})
        assert binary["found"] == 3

        merge = post_json(client, "/api/merge-sort", {"array": [5, 2, 9, 1, 3]})
        assert merge["array"] == [1, 2, 3, 5, 9]

        trie = post_json(client, "/api/trie", {"words": ["algo", "all", "also"], "query": "also"})
        assert trie["found"] is True

        fenwick = post_json(client, "/api/fenwick", {"array": [4, 7, 1, 9], "prefix": 3})
        assert fenwick["steps"][-1]["sum"] == 12

        kruskal = post_json(client, "/api/kruskal", {"nodes": 4, "edges": [[0, 1, 1], [1, 2, 2], [2, 3, 3], [0, 3, 10]]})
        assert kruskal["weight"] == 6

        sieve = post_json(client, "/api/sieve", {"n": 30})
        assert 29 in sieve["primes"]

    print("algorithm-visual-platform smoke test passed")


if __name__ == "__main__":
    main()
