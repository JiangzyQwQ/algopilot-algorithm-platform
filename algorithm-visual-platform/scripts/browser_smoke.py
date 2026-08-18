from __future__ import annotations

import sys


def main():
    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        raise SystemExit(
            "缺少可选依赖。请先运行：\n"
            "pip install playwright\n"
            "python -m playwright install chromium\n"
        )

    url = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:5001"
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1440, "height": 980})
        errors: list[str] = []
        page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
        page.goto(url, wait_until="load")
        page.wait_for_timeout(800)

        assert page.locator("#routeList button").count() == 4
        assert page.locator("#presetList button").count() == 3
        assert page.locator("#pseudoCode li").count() >= 4
        assert page.locator(".export-actions button").count() == 3
        assert page.locator("#codeLangTabs button").count() == 3
        assert page.locator("#shortcutTabs .tab").count() >= 1

        page.get_by_role("button", name="复杂").click()
        page.wait_for_timeout(500)
        assert page.locator("#astarView .cell").count() > 200

        page.get_by_role("button", name="JavaScript").click()
        assert "const" in page.locator("#sourceCode").inner_text()

        page.get_by_role("button", name="复杂度对比").click()
        page.wait_for_timeout(300)
        assert page.locator("#complexityBody tr").count() >= 15
        page.get_by_role("button", name="关闭").click()

        page.get_by_role("button", name="图论路线").click()
        page.wait_for_timeout(600)
        assert "BFS" in page.locator("#algoName").inner_text()

        page.get_by_role("button", name="保存当前案例").click()
        page.wait_for_timeout(200)
        assert page.locator("#savedCases .saved-case").count() >= 1

        page.get_by_role("button", name="打开 OI Wiki 算法目录").click()
        page.get_by_placeholder("搜索算法，例如：KMP、最短路、线段树").fill("Trie")
        assert page.locator("#catalogGrid article").count() >= 1
        page.get_by_role("button", name="添加到控制台").first.click()
        page.wait_for_timeout(200)
        assert page.locator("#shortcutTabs .tab").count() >= 1
        assert page.locator("#problemDetail .ac-code").count() == 1

        browser.close()

    assert not errors, errors
    print("browser smoke test passed")


if __name__ == "__main__":
    main()
