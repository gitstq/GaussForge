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
  <strong>Lightweight 3D Gaussian Splatting Visual Editor Engine</strong><br/>
  Visualize, edit, and optimize 3D Gaussian Splatting scenes right in your browser
</p>

---

## 🎉 Introduction

**GaussForge** is a lightweight WebGL-based 3D Gaussian Splatting visual editor engine that runs entirely in the browser — no installation required.

### 🔥 Inspiration

3D Gaussian Splatting is one of the most exciting 3D reconstruction technologies in recent years, but existing editing tools are either too complex or require local installation. GaussForge aims to deliver an **out-of-the-box, zero-install** browser-based editing experience.

### ✨ Differentiation Highlights

- 🚀 **Pure Browser Runtime** — Built on Three.js + WebGL, no backend needed
- 🎨 **7 Editing Tools** — Select, Brush, Eraser, Move, Scale, Rotate, Paint
- ⚡ **Custom Shaders** — High-performance Gaussian Splat rendering pipeline
- 📊 **Real-time Monitoring** — FPS, GPU memory, Splat count at a glance
- 🎮 **Orbit Camera** — Left-click rotate, right-click pan, scroll to zoom
- 📦 **Multi-format Export** — JSON and PLY format support
- ⌨️ **Full Keyboard Shortcuts** — 30+ shortcuts for maximum efficiency
- 🎭 **4 Quality Presets** — Low / Medium / High / Ultra
- 🔄 **3 Sort Algorithms** — Radial, Depth, and No-sort modes

---

## ✨ Core Features

| Feature | Description |
|---------|-------------|
| 🖱️ **7 Editing Tools** | Select, Brush, Eraser, Move, Scale, Rotate, Paint |
| 🎨 **Brush System** | Adjustable radius, strength, falloff mode, and color |
| ⚡ **WebGL Rendering** | Custom GLSL shaders for high-performance splat rendering |
| 📊 **Live Statistics** | FPS, Splat count, GPU memory usage monitoring |
| 🎮 **Camera Controls** | Orbit controls, 6 preset views, smooth damping |
| 📦 **File I/O** | JSON/PLY format import and export |
| ↩️ **Undo/Redo** | Complete history management system |
| ⌨️ **Keyboard Shortcuts** | 30+ keyboard shortcuts |
| 🎭 **Quality Presets** | 4 render quality levels for different hardware |
| 🔄 **Sort Algorithms** | Radial, Depth, and No-sort modes |

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0
- Modern browser (Chrome 90+, Firefox 90+, Edge 90+)

### Installation

```bash
# Clone the repository
git clone https://github.com/gitstq/GaussForge.git
cd GaussForge

# Install dependencies
npm install
```

### Local Development

```bash
# Start dev server (default port 3000)
npm run dev
```

### Production Build

```bash
# Build to dist/ directory
npm run build

# Preview the build
npm run preview
```

### Type Checking

```bash
# TypeScript type check
npm run lint
```

---

## 📖 Usage Guide

### Basic Operations

1. **Launch Editor** — Run `npm run dev` and open `http://localhost:3000`
2. **Generate Demo** — Click "Generate Demo Scene" in the right panel
3. **Camera Controls**:
   - 🖱️ Left-click drag → Rotate view
   - 🖱️ Right-click drag → Pan view
   - 🖱️ Scroll → Zoom in/out
4. **Switch Tools** — Click toolbar buttons or use shortcuts (V/B/E/G/S/R/P)

### Tool Reference

| Tool | Shortcut | Function |
|------|----------|----------|
| 🖱️ Select | V | Select Splats |
| 🖌️ Brush | B | Brush editing |
| 🧹 Eraser | E | Erase Splats |
| ✋ Move | G | Move Splats |
| 📐 Scale | S | Scale Splats |
| 🔄 Rotate | R | Rotate Splats |
| 🎨 Paint | P | Paint color |

### Brush Configuration

Adjust in the right panel under "Brush Settings":
- **Radius** — Brush radius (0.1 ~ 3.0)
- **Strength** — Brush strength (0.01 ~ 1.0)
- **Opacity** — Opacity (0.01 ~ 1.0)
- **Falloff** — Falloff mode (Linear / Gaussian / Smooth)
- **Color** — 8 preset colors

### File Operations

- **Import** — Click Open or `Ctrl+O`, select a `.json` Splat file
- **Export JSON** — Click Save or `Ctrl+S`
- **Export PLY** — Click "Export as PLY" in the right panel
- **Screenshot** — Click the screenshot button 📸

---

## 💡 Design Philosophy & Roadmap

### Tech Stack

| Technology | Why |
|------------|-----|
| **TypeScript** | Type safety, better code quality and DX |
| **React** | Component architecture, rich ecosystem, efficient state management |
| **Three.js** | Mature WebGL wrapper, powerful 3D rendering |
| **Vite** | Lightning-fast HMR, excellent build performance |
| **GLSL** | Custom shaders for high-performance Gaussian Splat rendering |

### Architecture

```
GaussForge/
├── src/
│   ├── core/           # Core engine
│   │   ├── engine.ts   # Gaussian Splat data engine
│   │   ├── renderer.ts # WebGL renderer
│   │   ├── camera.ts   # Orbit camera controller
│   │   ├── history.ts  # Undo/redo management
│   │   └── shortcuts.ts# Keyboard shortcut management
│   ├── components/     # React UI components
│   ├── hooks/          # Custom Hooks
│   ├── utils/          # Utility functions
│   ├── styles/         # Style definitions
│   └── types/          # TypeScript types
```

### Roadmap

- [ ] 🔮 Standard `.ply` Gaussian Splat file import
- [ ] 🤖 AI-assisted editing — Smart selection, auto-optimization
- [ ] 🎬 Animation system — Splat keyframe animation
- [ ] 🌐 WebGPU support — Next-gen graphics API
- [ ] 📱 Mobile adaptation — Touch gesture optimization
- [ ] 🔌 Plugin system — Extensible tool ecosystem
- [ ] 🎨 Material editing — PBR material support
- [ ] 💡 Lighting system — Dynamic lighting

---

## 📦 Build & Deployment

### Production Build

```bash
npm run build
```

Build output in `dist/`:
- `index.html` — Entry file
- `assets/` — JS/CSS assets

### Static Hosting

Deploy to any static hosting service:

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

### Browser Compatibility

| Browser | Minimum Version |
|---------|----------------|
| Chrome | 90+ |
| Firefox | 90+ |
| Edge | 90+ |
| Safari | 15+ |
| Node.js | 18+ |

---

## 🤝 Contributing

Contributions of all kinds are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details.

### Commit Convention

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: new feature
fix: bug fix
docs: documentation update
style: code formatting
refactor: code refactoring
perf: performance optimization
test: testing related
chore: build/toolchain
```

### Feedback

- 🐛 [File an Issue](https://github.com/gitstq/GaussForge/issues)
- 💬 [Discussions](https://github.com/gitstq/GaussForge/discussions)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/gitstq">GaussForge Team</a>
</p>
