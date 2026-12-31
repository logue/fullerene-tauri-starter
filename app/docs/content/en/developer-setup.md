# Developer Setup

## Prerequisites

- Node.js and pnpm
- Rust toolchain
- Tauri build prerequisites for your OS

## Install

```bash
pnpm install
```

## Run desktop app

```bash
pnpm dev:tauri
```

## Checks

`.github/workflows/ci.yml` runs these for every pull request, and also builds the app on Windows, Linux and macOS:

```bash
pnpm run check
pnpm run type-check
pnpm run test
pnpm run build:docs
cargo fmt --all --check
cargo clippy --workspace --all-targets -- -D warnings
cargo test --workspace
```
