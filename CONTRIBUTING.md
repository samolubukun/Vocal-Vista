# Contributing to VocalVista 🎙️

Thank you for your interest in contributing to **VocalVista**! We are thrilled to welcome developers, designers, voice AI enthusiasts, and open-source contributors of all skill levels. 

By contributing to VocalVista, you help us build a premier, accessible, and cutting-edge AI-native voice coaching platform for everyone.

---

## 📜 Table of Contents

1. [Code of Conduct](#-code-of-conduct)
2. [How Can I Contribute?](#-how-can-i-contribute)
   - [Reporting Bugs](#reporting-bugs)
   - [Suggesting Enhancements](#suggesting-enhancements)
   - [Pull Requests](#pull-requests)
3. [Local Development Setup](#-local-development-setup)
   - [Prerequisites](#prerequisites)
   - [Installation Steps](#installation-steps)
   - [Environment Variables](#environment-variables)
4. [Development Workflow & Standards](#-development-workflow--standards)
   - [Branching Strategy](#branching-strategy)
   - [Commit Message Guidelines](#commit-message-guidelines)
   - [Code Style & Formatting](#code-style--formatting)
5. [Convex & Real-Time Voice Guidelines](#-convex--real-time-voice-guidelines)
6. [Submitting a Pull Request](#-submitting-a-pull-request)
7. [Recognition & Community](#-recognition--community)

---

## 📜 Code of Conduct

This project and everyone participating in it is governed by the [VocalVista Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code. Please report unacceptable behavior to the project maintainers.

---

## 💡 How Can I Contribute?

### Reporting Bugs

Before creating a bug report, please check the [existing issues](https://github.com/samolubukun/Vocal-Vista/issues) to avoid duplicate reports. 

When reporting a bug, please use our **Bug Report Issue Template** and include:
- A clear and descriptive title.
- Steps to reproduce the problem.
- Expected vs. actual behavior.
- Screenshots, recordings, or browser console/terminal log snippets.
- Your OS, browser, and environment details.

### Suggesting Enhancements

We welcome feature requests and performance enhancement proposals! To suggest a feature:
- Search existing issues to ensure it hasn't been proposed yet.
- Use our **Feature Request Issue Template**.
- Provide a clear rationale explaining why this feature would benefit VocalVista users or developers.

### Pull Requests

We actively review pull requests! Follow these steps to ensure smooth reviews:
1. Check for open issues or open a new one to discuss major architectural changes before writing code.
2. Fork the repository and create a feature branch off `main`.
3. Keep PRs focused—one feature or fix per pull request.
4. Ensure code passes linting and builds cleanly locally (`npm run build`).

---

## ⚙️ Local Development Setup

### Prerequisites

Ensure you have the following installed on your machine:
- **Node.js**: v18.17.0 or higher (v20+ recommended)
- **npm**: v9+ (or `pnpm` / `yarn`)
- **Git**

### Installation Steps

1. **Fork and Clone the Repository**:
   ```bash
   git clone https://github.com/samolubukun/Vocal-Vista.git
   cd Vocal-Vista
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Set Up Environment Variables**:
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

4. **Initialize Convex Backend**:
   ```bash
   npx convex dev
   ```
   Follow the CLI prompts to link or set up your Convex project workspace.

5. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser to test the app.

---

## 🛠️ Development Workflow & Standards

### Branching Strategy

We use a standard Git feature-branch workflow:
- `main` — Production-ready release code.
- `feat/feature-name` — New features and enhancements.
- `fix/bug-description` — Bug fixes.
- `docs/topic-name` — Documentation improvements.
- `refactor/scope` — Code refactoring without functionality changes.

### Commit Message Guidelines

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

| Type | Description | Example |
| :--- | :--- | :--- |
| `feat` | A new feature | `feat(coaching): add custom persona creator` |
| `fix` | A bug fix | `fix(audio): resolve WebSocket disconnection on tab change` |
| `docs` | Documentation changes | `docs(contributing): update local setup steps` |
| `style` | Formatting, missing semi-colons, CSS tweaks | `style(dashboard): refine glassmorphism borders` |
| `refactor` | Code change that neither fixes a bug nor adds a feature | `refactor(convex): optimize credit deduction mutation` |
| `test` | Adding or updating tests | `test(auth): add unit test for session validation` |
| `chore` | Build process or auxiliary tool changes | `chore(deps): update Next.js to 15.1.0` |

### Code Style & Formatting

- **JavaScript / React**: Use functional components with hooks. Keep components modular and reusable under `app/` or `components/`.
- **CSS**: Styling is handled via **Tailwind CSS**. Avoid inline styles unless computing dynamic continuous values (e.g. real-time audio visualizer canvas metrics).
- **Icons**: Lucide React (`lucide-react`) is preferred for UI iconography.
- **UI Components**: Built using Radix UI primitives and Tailwind CSS.

---

## 🎙️ Convex & Real-Time Voice Guidelines

- **WebSockets & Deepgram**: Voice sessions run via bi-directional WebSockets (`Deepgram Voice Agent`). Handle connection states cleanly (`CONNECTING`, `OPEN`, `CLOSING`, `CLOSED`) to prevent audio leakages or memory leaks.
- **Convex Schema**: Database schema modifications must be updated in `convex/schema.js`. Ensure mutations strictly validate arguments (`v.string()`, `v.number()`, etc.).
- **Credit Safety**: Always respect user credit limits during live streaming to prevent unauthorized API charges.

---

## 🚀 Submitting a Pull Request

1. Push your branch to your fork:
   ```bash
   git push origin feat/my-amazing-feature
   ```
2. Open a Pull Request against the `main` branch of `samolubukun/Vocal-Vista`.
3. Fill out the **Pull Request Template**:
   - Link any related issue(s) using GitHub keywords (e.g., `Closes #42`).
   - Describe what was changed and why.
   - Attach screenshots or visual demos for UI/UX modifications.
4. Respond to feedback from maintainers in a friendly, constructive manner.

---

## 🌟 Recognition & Community

Contributors will be acknowledged in our release notes and listed as contributors on GitHub! 

If you like VocalVista, consider giving the repository a ⭐️ to help spread the word.

Happy coding & happy voice training! 🎙️✨
