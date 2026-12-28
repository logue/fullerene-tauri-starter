# アーキテクチャ

- `frontend`: Vue 3 + Carbon Web Components（Rstack / Rsbuild でビルド）
- `backend`: Rust + Tauri v2
- `scripts`: 自動化スクリプト
- `docker`: 再現可能ビルドの補助
- `docs`: 多言語ドキュメントサイト（Rspress）

## 実行時の流れ

1. フロントエンドが `composables/useAppCommands.ts` 経由で Tauri コマンドを呼び出す
2. バックエンドの `backend/src/command.rs` が処理する
3. 結果を Pinia またはコンポーネントの状態に入れ、UI に表示する

## Tauri と Rsbuild の接続

| 場面           | Tauri 側の設定       | Rsbuild 側の設定                          |
| -------------- | -------------------- | ----------------------------------------- |
| `tauri dev`    | `build.devUrl`       | `server.port: 1420` と `strictPort: true` |
| `tauri build`  | `build.frontendDist` | 既定の出力先 `frontend/dist`              |
| デバッグビルド | `TAURI_ENV_DEBUG`    | ソースマップを出力し、圧縮しない          |

Rsbuild 用の Tauri プラグインは不要です。設定は `frontend/rstack.config.ts` にあります。
