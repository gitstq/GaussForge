# Contributing to GaussForge 🎉

First off, thank you for considering contributing to GaussForge! It's people like you that make open source such a great community.

## Development Setup

### Prerequisites
- **Node.js** >= 18.0.0
- **npm** >= 9.0.0

### Steps

1. **Fork the repository**
2. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/GaussForge.git
   cd GaussForge
   ```
3. **Install dependencies**
   ```bash
   npm install
   ```
4. **Start development server**
   ```bash
   npm run dev
   ```
5. **Build for production**
   ```bash
   npm run build
   ```

## Code Style

- Use **TypeScript** for all new files
- Follow existing code patterns and naming conventions
- Add JSDoc comments for public APIs
- Keep components small and focused

## Pull Request Process

1. Create a feature branch from `main`
   ```bash
   git checkout -b feature/your-feature-name
   ```
2. Make your changes and commit with [Conventional Commits](https://www.conventionalcommits.org/)
   ```
   feat: add new splat selection tool
   fix: resolve camera rotation issue
   docs: update README installation guide
   ```
3. Push to your fork and open a Pull Request
4. Ensure all checks pass (TypeScript compilation, build)

## Issue Reporting

When filing issues, please include:
- **OS and browser version**
- **Steps to reproduce**
- **Expected vs actual behavior**
- **Screenshots** if applicable

## Feature Requests

We love new ideas! Please open an issue with:
- **Problem description** — what pain point does this solve?
- **Proposed solution** — how would you like it to work?
- **Alternatives considered** — any other approaches you've thought about

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
