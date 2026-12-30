# AGENTS.md

Repository-wide rules for AI coding agents. Narrower scope wins on conflict:
`crates/app-core/AGENTS.md`, `.github/instructions/*` > `.github/copilot-instructions.md` > this file.

## Repository

- Monorepo: `app/ui/` (Vue 3 + Carbon Web Components, Rstack), `crates/app-core/` (Rust 2024 + Tauri v2), `app/docs/` (Rspress).
- Package manager: pnpm. Tooling runs through Rstack (`rs`, see below).
- Keep the repository template-generic; no product-specific logic.
- `app.env` is the source of truth for app name/version; sync with `pnpm --filter tauri-ui sync:env` instead of editing version fields. It is committed, so no secrets; machine-specific values go in the ignored `.env`.

## Skills

Load the matching skill before working in an area (registry: `skills-lock.json`).

| Area         | Skills                                                                  |
| ------------ | ----------------------------------------------------------------------- |
| Vue          | `vue-best-practices`, `create-adaptable-composable`, `vue-debug-guides` |
| i18n / Pinia | `vue-i18n-skilld`, `vue-pinia-best-practices`                           |
| Tests        | `vue-testing-best-practices`                                            |
| Tauri / Rust | `tauri-v2`, `rust-best-practices`                                       |

- If a skill is missing locally, suggest `pnpm run skills:install` (or `npx skills add <repo> --skill <name>`) and continue.
- Never commit skill caches (`.agents/`, `.claude/skills/`).

## Commands

| Task                    | Command                                                  |
| ----------------------- | -------------------------------------------------------- |
| Frontend dev / build    | `pnpm run dev` / `pnpm run build`                        |
| Tauri app dev / build   | `pnpm run dev:tauri` / `pnpm run build:tauri`            |
| Type check (vize, TS 7) | `pnpm run type-check`                                    |
| Lint and format         | `pnpm run lint` (fixes), `pnpm run check` (reports only) |
| Tests                   | `pnpm run test`                                          |
| Docs site               | `pnpm run dev:docs` / `pnpm run build:docs`              |
| Rust                    | `cargo check`, `cargo clippy`, `cargo test`              |

Before finishing: `pnpm run check`, `pnpm run type-check` and `pnpm run test` must pass, plus `cargo clippy` for Rust changes.
Lint and format settings live only in the root `oxc.config.ts`. When running `oxlint` or `oxfmt` directly, always pass `-c oxc.config.ts`; without it they use their defaults.

## Documentation Comments (Mandatory)

New or modified symbols need English doc comments:

- TS/JS: JSDoc on functions, constants and classes (`@param`, `@returns`, `@throws`, `@example` as applicable).
- Rust: Rustdoc on functions, constants and types (`# Arguments`, `# Returns`, `# Errors`, `# Panics`, `# Examples` as applicable).

## Downstream App Specification (Fill This Section)

This is a template. When creating a concrete app, fill this in first and align app-specific work with it.

- App name / domain / target users:
- Supported platforms and release constraints:
- Core features and functional requirements:
- Non-functional requirements (performance, security, accessibility, localization, logging):
- Out of scope:
- Naming, API/command conventions, storage and error-handling policy:

## Rstack

Rstack CLI (`rs`) runs Rsbuild, Rstest and Rspress from each package's `rstack.config.ts`.

- Docs: `node_modules/rstack/docs/llms.txt`, or <https://rstack.rs/llms.txt>. Run `rs -h` for CLI help.
- Import test APIs from `rstack/test` and Rsbuild helpers from `rstack/app`.
- No Tauri plugin for Rsbuild is needed; the Tauri-related options are commented in `app/ui/rstack.config.ts`.
- `server.port` there and `build.devUrl` in `crates/app-core/tauri.conf.json` must match.

## Carbon

The UI uses the official `@carbon/web-components` as custom elements. Do not add `@carbon/vue` or `@carbon/react`.

- Register components in `app/ui/src/plugins/carbon.ts`, always through their `index.js`.
- Pass booleans, numbers and objects with `.prop` (`:open.prop="open"`); strings can be plain attributes.
- Events are `cds-*` custom events, such as `@cds-modal-closed`. `v-model` works on `cds-textarea` and `cds-text-input`.
- Icons: import from `@carbon/icons/es/<name>/<size>.js` and render with `<cds-icon>`.
- Style with Carbon tokens (`var(--cds-*)` or `@carbon/styles/scss/*`), not literal colors or sizes. Shadow DOM internals can only be styled through tokens and `::part()`.

## Translation Workflow

When adding or changing UI strings (`app/ui/src/locales/`, `<i18n>` blocks) or documentation (`app/docs/content/`), use the `translation-guard` MCP server:

1. Call `get_translation_context` with the source text to get the rules and matching terms from `TRANSLATION.md`.
2. Translate by those rules. In particular, tell actions, states and results apart.
3. Keep each sentence in one key, with placeholders for values. Never assemble a sentence from several keys or by concatenation; merge such keys if you find them.
4. Before saving, run `lint_translation` and fix what it reports. It does not check the meaning.

If the server is unavailable, read `TRANSLATION.md` instead, and `translation/<locale>.md` if it exists. Add a term there when a word needs a fixed translation.
