# Release and Packaging

## Production build

```bash
pnpm build:tauri
```

## Release

1. Set `VERSION` in `app.env`, run `pnpm --filter tauri-ui sync:env`, and run `cargo check` to update `Cargo.lock`.
2. Write `.github/release-notes.md`, and merge the changes into the default branch.
3. Push the tag, such as `v1.0.0`. The release workflow stops if it does not match `VERSION`.
4. The workflow attaches the installers to a draft release. Try them, then publish the draft.

## Documentation site

`.github/workflows/docs.yml` publishes `app/docs` to GitHub Pages. In a new repository, open **Settings** → **Pages** and set the source to **GitHub Actions** first, or the deployment fails. The workflow runs for the `master` branch; change this if your default branch has another name.

## Linux builds

Use helper scripts in `scripts/` with Docker files in `docker/` for reproducible builds.
