# 保研预推免个人项目

本仓库主项目为 `algorithm-visual-platform`，现已合并算法可视化与大模型代码辅助能力：

- 算法可视化：使用 Flask + JavaScript 展示经典算法执行过程。
- AI 代码助手：支持算法题解生成、C++/Python 参考代码生成、代码潜在 bug 检查和复杂度分析。
- 开源模型接入：支持 PyTorch + Transformers，可通过 `CODE_ASSISTANT_MODEL` 接入本地开源 LLM。
- 稳定演示：未配置模型时自动使用规则兜底模式。

最终展示和简历推荐使用已合并后的 `algorithm-visual-platform`。

## 快速开始

```bash
cd algorithm-visual-platform
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

浏览器打开 `http://127.0.0.1:5001`。

如需接入本地开源模型：

```bash
cd algorithm-visual-platform
pip install -r requirements-ai.txt
export CODE_ASSISTANT_MODEL="Qwen/Qwen2.5-Coder-0.5B-Instruct"
python app.py
```

`blog/技术博客草稿.md` 可直接改写后发布到 CSDN、知乎或个人博客。

## 一键自测

如果已经安装过依赖，可以在根目录运行：

```bash
./smoke_all.sh
```

该脚本会检查算法可视化接口和 AI 代码助手核心能力。
