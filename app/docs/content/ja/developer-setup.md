# 開発セットアップ

## 前提

- Node.jsとpnpm
- Rust toolchain
- OSに応じたTauriビルド要件

## 依存関係のインストール

```bash
pnpm install
```

## デスクトップアプリ起動

```bash
pnpm dev:tauri
```

## チェック

`.github/workflows/ci.yml`は、プルリクエストごとに次のコマンドを実行します。Windows、Linux、macOSでのアプリのビルドも行います。

```bash
pnpm run check
pnpm run type-check
pnpm run test
pnpm run build:docs
cargo fmt --all --check
cargo clippy --workspace --all-targets -- -D warnings
cargo test --workspace
```
