<p align="center">
  <a href="README.md">简体中文</a> | <a href="README.zh-TW.md">繁體中文</a> | <a href="README.en.md">English</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-1.0.0-blue" alt="Version" />
  <img src="https://img.shields.io/badge/license-MIT-green" alt="License" />
  <img src="https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Three.js-black?logo=three.js&logoColor=white" alt="Three.js" />
</p>

<h1 align="center">🔮 GaussForge</h1>

<p align="center">
  <strong>轻量级3D高斯泼溅可视化编辑引擎</strong><br/>
  在浏览器中可视化、编辑和优化3D高斯泼溅场景
</p>

---

## 🎉 项目介绍

**GaussForge** 是一款基于 WebGL 的轻量级 3D 高斯泼溅（3D Gaussian Splatting）可视化编辑引擎，完全在浏览器中运行，无需安装任何软件。

### 🔥 灵感来源

3D 高斯泼溅是近年来最令人兴奋的 3D 重建技术之一，但现有的编辑工具要么过于复杂，要么需要本地安装。GaussForge 致力于打造一个**开箱即用、零安装**的浏览器端编辑体验。

### ✨ 自研差异化亮点

- 🚀 **纯浏览器运行** — 基于 Three.js + WebGL，无需后端服务
- 🎨 **7种编辑工具** — 选择、画笔、橡皮擦、移动、缩放、旋转、涂色
- ⚡ **自定义着色器** — 高性能高斯泼溅渲染管线
- 📊 **实时性能监控** — FPS、GPU内存、Splat数量实时显示
- 🎮 **轨道相机控制** — 左键旋转、右键平移、滚轮缩放
- 📦 **多格式导出** — 支持 JSON 和 PLY 格式
- ⌨️ **完整快捷键** — 30+ 键盘快捷键提升效率
- 🎭 **4级渲染质量** — Low/Medium/High/Ultra 自由切换
- 🔄 **3种排序算法** — 径向排序、深度排序、无排序

---

## ✨ 核心特性

| 特性 | 描述 |
|------|------|
| 🖱️ **7种编辑工具** | 选择、画笔、橡皮擦、移动、缩放、旋转、涂色 |
| 🎨 **画笔系统** | 可调半径、强度、衰减模式、颜色 |
| ⚡ **WebGL渲染** | 自定义GLSL着色器，高性能高斯泼溅渲染 |
| 📊 **实时统计** | FPS、Splat数量、GPU内存使用监控 |
| 🎮 **相机控制** | 轨道控制、6个预设视角、阻尼平滑 |
| 📦 **文件I/O** | JSON/PLY格式导入导出 |
| ↩️ **撤销/重做** | 完整的历史记录管理 |
| ⌨️ **快捷键** | 30+键盘快捷键 |
| 🎭 **质量预设** | 4级渲染质量，适配不同硬件 |
| 🔄 **排序算法** | 径向、深度、无排序3种模式 |

---

## 🚀 快速开始

### 环境要求

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0
- 现代浏览器（Chrome 90+、Firefox 90+、Edge 90+）

### 安装

```bash
# 克隆仓库
git clone https://github.com/gitstq/GaussForge.git
cd GaussForge

# 安装依赖
npm install
```

### 本地启动

```bash
# 启动开发服务器（默认端口 3000）
npm run dev
```

### 构建生产版本

```bash
# 构建到 dist/ 目录
npm run build

# 预览构建结果
npm run preview
```

### 代码检查

```bash
# TypeScript 类型检查
npm run lint
```

---

## 📖 详细使用指南

### 基本操作

1. **启动编辑器** — 运行 `npm run dev` 后打开浏览器访问 `http://localhost:3000`
2. **生成演示场景** — 点击右侧面板的「Generate Demo Scene」按钮
3. **相机控制**：
   - 🖱️ 左键拖拽 → 旋转视角
   - 🖱️ 右键拖拽 → 平移视角
   - 🖱️ 滚轮 → 缩放
4. **切换工具** — 点击顶部工具栏或使用快捷键（V/B/E/G/S/R/P）

### 工具说明

| 工具 | 快捷键 | 功能 |
|------|--------|------|
| 🖱️ Select | V | 选择Splat |
| 🖌️ Brush | B | 画笔编辑 |
| 🧹 Eraser | E | 擦除Splat |
| ✋ Move | G | 移动Splat |
| 📐 Scale | S | 缩放Splat |
| 🔄 Rotate | R | 旋转Splat |
| 🎨 Paint | P | 涂色 |

### 画笔配置

在右侧面板的「Brush Settings」中可以调整：
- **Radius** — 画笔半径（0.1 ~ 3.0）
- **Strength** — 画笔强度（0.01 ~ 1.0）
- **Opacity** — 透明度（0.01 ~ 1.0）
- **Falloff** — 衰减模式（Linear / Gaussian / Smooth）
- **Color** — 8种预设颜色

### 文件操作

- **导入** — 点击 Open 或 `Ctrl+O`，选择 `.json` 格式的Splat文件
- **导出JSON** — 点击 Save 或 `Ctrl+S`
- **导出PLY** — 点击右侧面板的「Export as PLY」
- **截图** — 点击截图按钮 📸

---

## 💡 设计思路与迭代规划

### 技术选型

| 技术 | 选型原因 |
|------|----------|
| **TypeScript** | 类型安全，提升代码质量和开发体验 |
| **React** | 组件化架构，丰富的生态，高效的状态管理 |
| **Three.js** | 成熟的WebGL封装，强大的3D渲染能力 |
| **Vite** | 极速HMR，优秀的构建性能 |
| **GLSL** | 自定义着色器，实现高性能高斯泼溅渲染 |

### 架构设计

```
GaussForge/
├── src/
│   ├── core/           # 核心引擎
│   │   ├── engine.ts   # 高斯泼溅数据引擎
│   │   ├── renderer.ts # WebGL渲染器
│   │   ├── camera.ts   # 轨道相机控制器
│   │   ├── history.ts  # 撤销/重做管理
│   │   └── shortcuts.ts# 快捷键管理
│   ├── components/     # React UI组件
│   ├── hooks/          # 自定义Hooks
│   ├── utils/          # 工具函数
│   ├── styles/         # 样式定义
│   └── types/          # TypeScript类型
```

### 后续迭代计划

- [ ] 🔮 支持导入标准 `.ply` 格式的高斯泼溅文件
- [ ] 🤖 AI辅助编辑 — 智能选区、自动优化
- [ ] 🎬 动画系统 — Splat关键帧动画
- [ ] 🌐 WebGPU支持 — 下一代图形API
- [ ] 📱 移动端适配 — 触摸手势优化
- [ ] 🔌 插件系统 — 可扩展的工具生态
- [ ] 🎨 材质编辑 — PBR材质支持
- [ ] 💡 灯光系统 — 动态光照

---

## 📦 打包与部署指南

### 构建生产版本

```bash
npm run build
```

构建产物在 `dist/` 目录下：
- `index.html` — 入口文件
- `assets/` — JS/CSS资源文件

### 部署到静态托管

构建产物可以直接部署到任何静态文件托管服务：

**Vercel:**
```bash
npx vercel --prod
```

**Netlify:**
```bash
npx netlify deploy --prod --dir=dist
```

**GitHub Pages:**
```bash
# 将 dist/ 目录推送到 gh-pages 分支
git subtree push --prefix dist origin gh-pages
```

**Nginx:**
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/dist;
    index index.html;
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### 兼容环境

| 环境 | 最低版本 |
|------|----------|
| Chrome | 90+ |
| Firefox | 90+ |
| Edge | 90+ |
| Safari | 15+ |
| Node.js | 18+ |

---

## 🤝 贡献指南

我们欢迎各种形式的贡献！请阅读 [CONTRIBUTING.md](CONTRIBUTING.md) 了解详情。

### 提交规范

使用 [Conventional Commits](https://www.conventionalcommits.org/) 格式：

```
feat: 新增功能
fix: 修复问题
docs: 文档更新
style: 代码格式
refactor: 代码重构
perf: 性能优化
test: 测试相关
chore: 构建/工具链
```

### 反馈渠道

- 🐛 [提交 Issue](https://github.com/gitstq/GaussForge/issues)
- 💬 [讨论区](https://github.com/gitstq/GaussForge/discussions)

---

## 📄 开源协议

本项目基于 [MIT License](LICENSE) 开源。

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/gitstq">GaussForge Team</a>
</p>
