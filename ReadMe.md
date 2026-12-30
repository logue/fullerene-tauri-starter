<figure align="center">

![logo](./crates/app-core/icons/Square284x284Logo.png)

</figure>

# Fullerene Tauri Starter

A modern desktop application template built with Tauri v2, Vue 3, Carbon and Rstack.

## Features

- 🎨 UI built with the Carbon Design System
- 🌍 Multi-language support (i18n)
- 🌓 Dark/Light theme
- 📦 State management with Pinia
- 🗂️ File system operations with Tauri plugins
- 🔔 System notifications
- 🚀 Fast and lightweight Rust backend
- 📱 Cross-platform (Windows, macOS, Linux)

## Tech Stack

### Frontend

- Vue 3 (Composition API)
- TypeScript
- Carbon Web Components (`@carbon/web-components`)
- Pinia
- Vue I18n
- Rstack (Rsbuild, Rstest, Rspress)

### Backend

- Rust
- Tauri v2
- Tauri Plugins (dialog, fs, notification, opener, os)

## Development

### Prerequisites

- Node.js >= 24
- pnpm >= 12
- Rust >= 1.100.1
- Tauri CLI

### Setup

```bash
# Install dependencies
pnpm install

# Run development server
pnpm run dev:tauri
```

### Git hooks

`pnpm install` sets up the Rstack hooks in `.rstack/hooks/`. On commit, Oxlint and Oxfmt run against the staged files.

### Checks

```bash
pnpm run check       # Lint and format check (Oxlint, Oxfmt)
pnpm run type-check  # Type check, including .vue files (vize)
pnpm run test        # Unit tests (Rstest)
```

### Build

```bash
# Build for production
pnpm run build:tauri
```

## 🤖 AI-Driven Development (Optional)

This template supports AI-driven development via [Agent Skills](https://www.skills.sh/).
To prevent repository bloating and CI/CD overhead, `.agents/` is excluded from Git (`.gitignore`).

If you are using AI agents (e.g., Claude Code, GitHub Copilot), we highly recommend installing the following skills in your local environment:

```bash
# Install recommended skills for this template
npx skills add https://github.com/nodnarbnitram/claude-code-extensions --skill tauri-v2
npx skills add https://github.com/hyf0/vue-skills --skill vue-best-practices
npx skills add https://github.com/harlan-zw/vue-ecosystem-skills --skill vue-i18n-skilld
```

### Why not pre-installed? (Architecture Design)

- Zero CI/CD Overhead: Prevents downloading megabytes of duplicate documentation during production builds on GitHub Actions or Vercel.
- Always Latest API: Ensures your AI agent always fetches the latest API references dynamicly, preventing AI hallucinations caused by stale, hard-coded markdown files.

## Carbon with Vue

The UI uses IBM's official [`@carbon/web-components`](https://web-components.carbondesignsystem.com/) as custom elements, not the Vue port of Carbon. Register the components you use in `app/ui/src/plugins/carbon.ts`, then write them in templates:

```vue
<cds-modal :open.prop="open" @cds-modal-closed="open = false">
```

IBM Plex Sans and Mono are bundled, so the app works offline. They have no CJK glyphs; Japanese, Chinese and Korean text uses the fonts of the operating system.

The install scripts of the Carbon packages only send usage data to IBM Telemetry. pnpm does not run them (see `pnpm-workspace.yaml`).

## Customization

### 1. Configure Application Settings

Edit `app.env` to customize your application. It is committed, so keep secrets out of it:

```bash
# Application Information
PUBLIC_APP_NAME="Your App Name"
APP_NAME_KEBAB=your-app-name
APP_DESCRIPTION="Your app description"
APP_SUMMARY="Short summary"

# Author Information
AUTHOR_NAME="Your Name"
AUTHOR_EMAIL=your@email.com

# GitHub Repository
GITHUB_USER=username
GITHUB_REPO=repository-name

# URLs
PUBLIC_PROJECT_URL=https://github.com/username/repository
HOMEPAGE_URL=https://yourdomain.com
DOCS_URL=https://yourdomain.com/docs
```

Settings of your own machine, such as the Docker build limits, go in `.env`, which Git ignores. Copy `.env.example` to start.

### 2. Update Package Metadata

The build scripts automatically generate package files from `app.env`:

- Chocolatey: `.choco/app.nuspec.template` → `.choco/{APP_NAME_KEBAB}.nuspec`
- Homebrew: `.homebrew/app.rb.template` → `.homebrew/{APP_NAME_KEBAB}.rb`

### 3. Synchronize Version Numbers

After changing `VERSION` in `app.env`, run the version sync script to update all configuration files:

**Windows (PowerShell):**

```powershell
.\scripts\update-version.ps1
```

**macOS/Linux (Bash):**

```bash
./scripts/update-version.sh
```

This will automatically update:

- `app/ui/package.json`
- `crates/app-core/tauri.conf.json`
- `crates/app-core/Cargo.toml`

### 4. Other Customizations

1. Replace icons in `crates/app-core/icons/`
2. Customize `app/ui/src/components/MainContent.vue` with your own logic
3. Add your own Tauri commands in `crates/app-core/src/command.rs`
4. Update localization files in `app/ui/src/locales/`
5. If your app needs C/C++ libraries, list them in `vcpkg/packages.txt` and run `crates/app-core/setup-vcpkg.sh` (`setup-vcpkg.ps1` on Windows) to install them with vcpkg

## Project Structure

```
.
├─ app/                      # User-facing packages
│  ├─ ui/                    # Frontend (Vue 3 + Carbon + Rstack)
│  │  └─ src/
│  │     ├─ components/      # UI components
│  │     ├─ composables/     # Reusable logic (hooks)
│  │     ├─ locales/         # i18n YAML files
│  │     ├─ plugins/         # Carbon, i18n
│  │     ├─ store/           # Pinia stores
│  │     ├─ styles/          # Global styles
│  │     └─ types/           # Frontend types
│  └─ docs/                  # Documentation site (Rspress)
├─ crates/                   # Rust crates (Cargo workspace)
│  └─ app-core/              # Tauri application
│     └─ src/
│        ├─ main.rs          # Tauri entry
│        ├─ command.rs       # Tauri commands
│        ├─ error.rs         # App error types
│        ├─ logging.rs       # Logging helpers
│        └─ lib.rs           # Public exports
├─ scripts/                  # Utility scripts (version sync, etc.)
├─ vcpkg/                    # C/C++ libraries to install with vcpkg
├─ app.env                   # App configuration
└─ ReadMe.md                 # Project overview
```

- app/ui/src is the Vue frontend and UI logic.
- crates/app-core/src is the Rust backend for Tauri commands.
- app/docs is the static documentation site.

## License

©2026 by Logue. Licensed under the [MIT License](LICENSE).

This template is not officially endorsed by tauri.

## 🎨 Crafted for Developers

This template is built with a focus on **UI/UX excellence** and **modern developer experience**. Maintaining it involves constant testing and updates to ensure everything works seamlessly.

If you appreciate the attention to detail in this project, a small sponsorship would go a long way in supporting my work across the Vue.js and Metaverse ecosystems.

[![GitHub Sponsors](https://img.shields.io/github/sponsors/logue?label=Sponsor&logo=github&color=ea4aaa)](https://github.com/sponsors/logue)
