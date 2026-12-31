# リリースとパッケージング

## 本番ビルド

```bash
pnpm build:tauri
```

## リリース

1. `app.env`の`VERSION`を変更し、`pnpm --filter tauri-ui sync:env`を実行します。続けて`cargo check`を実行し、`Cargo.lock`を更新します。
2. `.github/release-notes.md`を書き、変更を既定のブランチにマージします。
3. `v1.0.0`のようなタグをpushします。`VERSION`と一致しない場合、リリースのワークフローは停止します。
4. ワークフローは、インストーラーを下書きのリリースに添付します。動作を確かめてから、下書きを公開します。

## ドキュメントサイト

`.github/workflows/docs.yml`は、`app/docs`をGitHub Pagesに公開します。新しいリポジトリでは、先に**Settings** → **Pages**を開き、公開元を**GitHub Actions**に設定してください。設定しないと公開に失敗します。ワークフローは`master`ブランチで動くので、既定のブランチ名が違う場合は変更してください。

## Linuxビルド

`docker/`と`scripts/`の補助スクリプトを使って再現可能なビルドを行います。
