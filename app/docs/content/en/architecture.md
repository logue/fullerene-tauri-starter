# Architecture

- `app/ui`: Vue 3 + Carbon Web Components, built with Rstack (Rsbuild)
- `crates/app-core`: Rust + Tauri v2
- `scripts`: automation scripts
- `docker`: reproducible build helpers
- `app/docs`: multilingual documentation site (Rspress)

## Runtime flow

1. The frontend calls a Tauri command through `composables/useAppCommands.ts`.
2. The backend handles it in `crates/app-core/src/command.rs`.
3. The result is stored in Pinia or component state and shown in the UI.

## How Tauri and Rsbuild connect

| Phase         | Tauri setting        | Rsbuild side                                |
| ------------- | -------------------- | ------------------------------------------- |
| `tauri dev`   | `build.devUrl`       | `server.port: 1420` with `strictPort: true` |
| `tauri build` | `build.frontendDist` | default output directory, `app/ui/dist`     |
| Debug build   | `TAURI_ENV_DEBUG`    | source maps on, minification off            |

No Tauri plugin for Rsbuild is needed. See `app/ui/rstack.config.ts`.
