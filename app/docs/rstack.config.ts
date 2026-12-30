import { fileURLToPath } from 'node:url';

import { pluginFullerene } from '@c60/rspress';
import { define } from 'rstack';
import { loadEnv } from 'rstack/app';

/** Values shared with the app through the root .env file. */
const { parsed } = loadEnv({
  cwd: fileURLToPath(new URL('../..', import.meta.url))
});

/** Site title and top page title. */
const title =
  parsed.DOCS_TITLE ?? parsed.PUBLIC_APP_NAME ?? 'Fullerene Tauri App';

/**
 * Documentation site (Rspress).
 *
 * `DOCS_BASE` is the public path of the deployed site, such as `/my-app/`.
 *
 * @see {@link https://rspress.rs/api/config/config-basic | Rspress Config}
 */
define.doc({
  root: 'content',
  base: process.env.DOCS_BASE ?? '/',
  outDir: 'dist',
  title,
  description: parsed.APP_DESCRIPTION,
  icon: '/favicon.ico',
  lang: 'en',
  locales: [
    { lang: 'en', label: 'English' },
    { lang: 'fr', label: 'Français' },
    { lang: 'ja', label: '日本語' },
    { lang: 'ko', label: '한국어' },
    { lang: 'zhHans', label: '简体中文' },
    { lang: 'zhHant', label: '繁體中文' }
  ],
  route: {
    exclude: ['components/**'],
    // Links to a translated page open that page, whatever the browser's language is.
    localeRedirect: 'only-default-lang'
  },
  plugins: [pluginFullerene()],
  themeConfig: {
    socialLinks: parsed.PUBLIC_PROJECT_URL
      ? [
          {
            icon: 'github',
            mode: 'link',
            content: parsed.PUBLIC_PROJECT_URL
          }
        ]
      : [],
    footer: {
      message:
        '<p>&copy; 2026 by <a href="https://v.logue.dev">Logue</a>.<br />Licensed under the <a href="https://opensource.org/license/mit">MIT License</a>.</p>'
    }
  }
});
