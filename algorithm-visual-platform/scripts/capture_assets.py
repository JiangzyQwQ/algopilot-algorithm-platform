from __future__ import annotations

import argparse
import time
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SCREENSHOT = ROOT / "static" / "screenshots" / "algorithm-platform.png"
GIF = ROOT / "static" / "screenshots" / "algorithm-demo.gif"


def ensure_dependencies():
    try:
        import PIL.Image  # noqa: F401
        import playwright.sync_api  # noqa: F401
    except ImportError as exc:
        raise SystemExit(
            "缺少可选依赖。请先运行：\n"
            "pip install playwright pillow\n"
            "python -m playwright install chromium\n"
        ) from exc


def wait_for_server(url: str, timeout: float = 10.0):
    import urllib.request

    deadline = time.time() + timeout
    while time.time() < deadline:
        try:
            with urllib.request.urlopen(url, timeout=1) as response:
                if response.status == 200:
                    return
        except Exception:
            time.sleep(0.25)
    raise RuntimeError(f"服务未就绪：{url}")


def capture(url: str, frames: int):
    from PIL import Image
    from playwright.sync_api import sync_playwright

    SCREENSHOT.parent.mkdir(parents=True, exist_ok=True)
    frame_paths = []

    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1440, "height": 980}, device_scale_factor=1)
        page.goto(url, wait_until="load")
        page.wait_for_timeout(800)
        page.screenshot(path=SCREENSHOT, full_page=True)

        page.get_by_role("button", name="打开 OI Wiki 算法目录").click()
        page.get_by_placeholder("搜索算法，例如：KMP、最短路、线段树").fill("Kruskal")
        page.get_by_role("button", name="打开可视化").click()
        page.wait_for_timeout(600)
        for index in range(frames):
            if index:
                page.get_by_role("button", name="下一步").click()
                page.wait_for_timeout(180)
            path = SCREENSHOT.parent / f"_frame_{index:02d}.png"
            page.screenshot(path=path, full_page=True)
            frame_paths.append(path)
        browser.close()

    images = [Image.open(path).convert("P", palette=Image.ADAPTIVE) for path in frame_paths]
    images[0].save(GIF, save_all=True, append_images=images[1:], duration=260, loop=0)
    for path in frame_paths:
        path.unlink(missing_ok=True)


def main():
    parser = argparse.ArgumentParser(description="生成 README 截图和 GIF 演示素材")
    parser.add_argument("--url", default="http://127.0.0.1:5001", help="已经运行的平台地址")
    parser.add_argument("--frames", type=int, default=10, help="GIF 帧数")
    args = parser.parse_args()

    ensure_dependencies()
    wait_for_server(f"{args.url}/api/health")
    capture(args.url, args.frames)
    print(f"截图已生成：{SCREENSHOT}")
    print(f"GIF 已生成：{GIF}")


if __name__ == "__main__":
    main()
