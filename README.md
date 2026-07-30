# 思想星海 · Sea of Thoughts

> 一个收录人类经典文字的互动宇宙图书馆

## 项目简介

《思想星海》是一个纯前端 3D 互动体验项目。用户进入一个真实感的宇宙空间，探索不同主题的思想星云，每颗星辰隐藏一句经典文字。

## 核心特性

- 🌌 **真实感宇宙场景** — 银河、星尘、星光、星云多层渲染
- 🎨 **四大主题星云** — 爱情🌹、励志🔥、孤独🌙、文学📖
- ✨ **自定义 Shader** — 星云粒子、星辰闪烁、泛光效果
- 📱 **移动端适配** — 手机/平板/电脑全兼容
- 💫 **流畅交互** — 相机飞行动画、星辰点击、文字卡片展示
- ⭐ **收藏系统** — "我的星座"，localStorage 持久化
- 📦 **JSON 数据驱动** — 文案与代码分离，易于扩展

## 技术栈

- HTML5 + CSS3 + JavaScript (ES Modules)
- Three.js (WebGL)
- 自定义 GLSL Shader
- 后处理泛光效果 (UnrealBloomPass)

## 部署到 GitHub Pages

### 方法一：直接推送

1. 在 GitHub 创建新仓库（如 `thought-sea`）
2. 将 `thought-sea/` 目录下所有文件推送到仓库：

```bash
cd thought-sea
git init
git add .
git commit -m "Initial commit: 思想星海"
git branch -M main
git remote add origin https://github.com/你的用户名/thought-sea.git
git push -u origin main
```

3. 进入仓库 Settings → Pages
4. Source 选择 `main` 分支，目录选 `/ (root)`
5. 保存后等待部署完成
6. 访问 `https://你的用户名.github.io/thought-sea/`

### 方法二：使用 GitHub CLI

```bash
cd thought-sea
gh repo create thought-sea --public --source=. --push
```

然后在 GitHub 网页上启用 Pages。

## 项目结构

```
thought-sea/
├── index.html          # 入口页面
├── css/
│   └── style.css       # 样式表（HUD、卡片、面板）
├── js/
│   ├── main.js         # 主入口，初始化与渲染循环
│   ├── universe.js     # 宇宙场景（背景星、星尘、银河）
│   ├── nebula.js       # 星云与星辰系统
│   ├── camera.js       # 相机控制与飞行动画
│   ├── ui.js           # UI 管理（卡片、面板、标签）
│   └── collection.js   # 收藏管理（localStorage）
├── data/
│   └── quotes.json     # 文案数据（JSON 格式）
└── README.md
```

## 数据格式

在 `data/quotes.json` 中添加文案：

```json
{
  "nebulae": [
    {
      "id": "unique-id",
      "name": "星云名称",
      "emoji": "🌟",
      "color": "#ff4466",
      "glowColor": "#ff2244",
      "position": [x, y, z],
      "quotes": [
        {
          "text": "文字内容",
          "author": "作者"
        }
      ]
    }
  ]
}
```

## 交互说明

| 操作 | 宇宙视角 | 星云内部 |
|------|---------|---------|
| 拖动 | 旋转视角 | 环绕观察 |
| 滚轮/双指缩放 | 缩放 | 缩放 |
| 点击星云 | 飞入星云 | — |
| 点击星辰 | — | 显示文字卡片 |
| 返回按钮 | — | 返回宇宙 |

## License

MIT
