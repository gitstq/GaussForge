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
  <strong>輕量級3D高斯潑濺視覺化編輯引擎</strong><br/>
  在瀏覽器中視覺化、編輯和優化3D高斯潑濺場景
</p>

---

## 🎉 專案介紹

**GaussForge** 是一款基於 WebGL 的輕量級 3D 高斯潑濺（3D Gaussian Splatting）視覺化編輯引擎，完全在瀏覽器中運行，無需安裝任何軟體。

### 🔥 靈感來源

3D 高斯潑濺是近年來最令人興奮的 3D 重建技術之一，但現有的編輯工具要麼過於複雜，要麼需要本機安裝。GaussForge 致力於打造一個**開箱即用、零安裝**的瀏覽器端編輯體驗。

### ✨ 自研差異化亮點

- 🚀 **純瀏覽器運行** — 基於 Three.js + WebGL，無需後端服務
- 🎨 **7種編輯工具** — 選擇、畫筆、橡皮擦、移動、縮放、旋轉、塗色
- ⚡ **自訂著色器** — 高效能高斯潑濺渲染管線
- 📊 **即時效能監控** — FPS、GPU記憶體、Splat數量即時顯示
- 🎮 **軌道相機控制** — 左鍵旋轉、右鍵平移、滾輪縮放
- 📦 **多格式匯出** — 支援 JSON 和 PLY 格式
- ⌨️ **完整快捷鍵** — 30+ 鍵盤快捷鍵提升效率
- 🎭 **4級渲染品質** — Low/Medium/High/Ultra 自由切換
- 🔄 **3種排序演算法** — 徑向排序、深度排序、無排序

---

## ✨ 核心特性

| 特性 | 描述 |
|------|------|
| 🖱️ **7種編輯工具** | 選擇、畫筆、橡皮擦、移動、縮放、旋轉、塗色 |
| 🎨 **畫筆系統** | 可調半徑、強度、衰減模式、顏色 |
| ⚡ **WebGL渲染** | 自訂GLSL著色器，高效能高斯潑濺渲染 |
| 📊 **即時統計** | FPS、Splat數量、GPU記憶體使用監控 |
| 🎮 **相機控制** | 軌道控制、6個預設視角、阻尼平滑 |
| 📦 **檔案I/O** | JSON/PLY格式匯入匯出 |
| ↩️ **撤銷/重做** | 完整的歷史記錄管理 |
| ⌨️ **快捷鍵** | 30+鍵盤快捷鍵 |
| 🎭 **品質預設** | 4級渲染品質，適配不同硬體 |
| 🔄 **排序演算法** | 徑向、深度、無排序3種模式 |

---

## 🚀 快速開始

### 環境需求

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0
- 現代瀏覽器（Chrome 90+、Firefox 90+、Edge 90+）

### 安裝

```bash
# 克隆倉庫
git clone https://github.com/gitstq/GaussForge.git
cd GaussForge

# 安裝依賴
npm install
```

### 本機啟動

```bash
# 啟動開發伺服器（預設連接埠 3000）
npm run dev
```

### 建構生產版本

```bash
# 建構到 dist/ 目錄
npm run build

# 預覽建構結果
npm run preview
```

### 程式碼檢查

```bash
# TypeScript 類型檢查
npm run lint
```

---

## 📖 詳細使用指南

### 基本操作

1. **啟動編輯器** — 執行 `npm run dev` 後開啟瀏覽器存取 `http://localhost:3000`
2. **產生演示場景** — 點擊右側面板的「Generate Demo Scene」按鈕
3. **相機控制**：
   - 🖱️ 左鍵拖曳 → 旋轉視角
   - 🖱️ 右鍵拖曳 → 平移視角
   - 🖱️ 滾輪 → 縮放
4. **切換工具** — 點擊頂部工具列或使用快捷鍵（V/B/E/G/S/R/P）

### 工具說明

| 工具 | 快捷鍵 | 功能 |
|------|--------|------|
| 🖱️ Select | V | 選擇Splat |
| 🖌️ Brush | B | 畫筆編輯 |
| 🧹 Eraser | E | 擦除Splat |
| ✋ Move | G | 移動Splat |
| 📐 Scale | S | 縮放Splat |
| 🔄 Rotate | R | 旋轉Splat |
| 🎨 Paint | P | 塗色 |

### 畫筆配置

在右側面板的「Brush Settings」中可以調整：
- **Radius** — 畫筆半徑（0.1 ~ 3.0）
- **Strength** — 畫筆強度（0.01 ~ 1.0）
- **Opacity** — 透明度（0.01 ~ 1.0）
- **Falloff** — 衰減模式（Linear / Gaussian / Smooth）
- **Color** — 8種預設顏色

### 檔案操作

- **匯入** — 點擊 Open 或 `Ctrl+O`，選擇 `.json` 格式的Splat檔案
- **匯出JSON** — 點擊 Save 或 `Ctrl+S`
- **匯出PLY** — 點擊右側面板的「Export as PLY」
- **截圖** — 點擊截圖按鈕 📸

---

## 💡 設計思路與迭代規劃

### 技術選型

| 技術 | 選型原因 |
|------|----------|
| **TypeScript** | 類型安全，提升程式碼品質和開發體驗 |
| **React** | 元件化架構，豐富的生態，高效的狀態管理 |
| **Three.js** | 成熟的WebGL封裝，強大的3D渲染能力 |
| **Vite** | 極速HMR，優秀的建構效能 |
| **GLSL** | 自訂著色器，實現高效能高斯潑濺渲染 |

### 架構設計

```
GaussForge/
├── src/
│   ├── core/           # 核心引擎
│   │   ├── engine.ts   # 高斯潑濺資料引擎
│   │   ├── renderer.ts # WebGL渲染器
│   │   ├── camera.ts   # 軌道相機控制器
│   │   ├── history.ts  # 撤銷/重做管理
│   │   └── shortcuts.ts# 快捷鍵管理
│   ├── components/     # React UI元件
│   ├── hooks/          # 自訂Hooks
│   ├── utils/          # 工具函數
│   ├── styles/         # 樣式定義
│   └── types/          # TypeScript類型
```

### 後續迭代計畫

- [ ] 🔮 支援匯入標準 `.ply` 格式的高斯潑濺檔案
- [ ] 🤖 AI輔助編輯 — 智慧選區、自動優化
- [ ] 🎬 動畫系統 — Splat關鍵幀動畫
- [ ] 🌐 WebGPU支援 — 下一代圖形API
- [ ] 📱 行動端適配 — 觸控手勢優化
- [ ] 🔌 外掛系統 — 可擴展的工具生態
- [ ] 🎨 材質編輯 — PBR材質支援
- [ ] 💡 燈光系統 — 動態光照

---

## 📦 打包與部署指南

### 建構生產版本

```bash
npm run build
```

建構產物在 `dist/` 目錄下：
- `index.html` — 進入點檔案
- `assets/` — JS/CSS資源檔案

### 部署到靜態託管

建構產物可以直接部署到任何靜態檔案託管服務：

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
# 將 dist/ 目錄推送到 gh-pages 分支
git subtree push --prefix dist origin gh-pages
```

### 相容環境

| 環境 | 最低版本 |
|------|----------|
| Chrome | 90+ |
| Firefox | 90+ |
| Edge | 90+ |
| Safari | 15+ |
| Node.js | 18+ |

---

## 🤝 貢獻指南

我們歡迎各種形式的貢獻！請閱讀 [CONTRIBUTING.md](CONTRIBUTING.md) 了解詳情。

### 提交規範

使用 [Conventional Commits](https://www.conventionalcommits.org/) 格式：

```
feat: 新增功能
fix: 修復問題
docs: 文件更新
style: 程式碼格式
refactor: 程式碼重構
perf: 效能優化
test: 測試相關
chore: 建構/工具鏈
```

### 回饋管道

- 🐛 [提交 Issue](https://github.com/gitstq/GaussForge/issues)
- 💬 [討論區](https://github.com/gitstq/GaussForge/discussions)

---

## 📄 開源協議

本專案基於 [MIT License](LICENSE) 開源。

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/gitstq">GaussForge Team</a>
</p>
