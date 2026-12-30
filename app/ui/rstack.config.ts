import { fileURLToPath } from 'node:url';

import vueI18n from '@intlify/unplugin-vue-i18n/webpack';
import { pluginSass } from '@rsbuild/plugin-sass';
import { pluginTypeCheck } from '@rsbuild/plugin-type-check';
import { pluginVue } from '@rsbuild/plugin-vue';
import { RsdoctorRspackPlugin } from '@rsdoctor/core';
import { pluginVueDevTools } from '@vue-devtools-rstack/rsbuild';
import { define } from 'rstack';
import { loadEnv } from 'rstack/app';

/** Repository root, where the shared `.env` lives. */
const envRoot = fileURLToPath(new URL('../..', import.meta.url));

/** Locale files compiled ahead of time by vue-i18n. */
const localeFiles = fileURLToPath(
  new URL('./src/locales/**/*.yaml', import.meta.url)
);

/**
 * Application build (Rsbuild).
 *
 * No Tauri-specific plugin is needed: everything Tauri expects from a frontend
 * is covered by the options marked with "Tauri:" below.
 *
 * @see {@link https://rsbuild.rs/config/ | Rsbuild Config}
 * @see {@link https://v2.tauri.app/start/frontend/ | Tauri frontend configuration}
 */
define.app(({ envMode }) => {
  // Exposes PUBLIC_* as `import.meta.env.PUBLIC_*`.
  const { parsed, publicVars, filePaths } = loadEnv({
    cwd: envRoot,
    mode: envMode
  });

  // Tauri: set by the CLI for `tauri dev` and `tauri build --debug`.
  const isTauriDebug = process.env.TAURI_ENV_DEBUG === 'true';

  return {
    plugins: [
      pluginVue({
        vueLoaderOptions: {
          compilerOptions: {
            // Carbon Web Components are native custom elements.
            isCustomElement: tag => tag.startsWith('cds-')
          }
        }
      }),
      pluginSass(),
      pluginTypeCheck({
        tsCheckerOptions: {
          typescript: { configFile: './tsconfig.app.json' }
        }
      }),
      pluginVueDevTools()
    ],
    source: {
      entry: { index: './src/main.ts' },
      define: {
        ...publicVars,
        __APP_NAME__: JSON.stringify(parsed.PUBLIC_APP_NAME ?? 'Tauri App'),
        __APP_VERSION__: JSON.stringify(parsed.VERSION ?? '0.0.0'),
        __BUILD_DATE__: JSON.stringify(new Date().toISOString())
      },
      // Carbon and Lit ship ES2022; compile them for the WebViews listed below.
      include: [/node_modules[\\/](?:@carbon|@lit|lit)/],
      tsconfigPath: './tsconfig.app.json'
    },
    resolve: {
      alias: { '@': './src' }
    },
    html: {
      template: './index.html',
      title: parsed.PUBLIC_APP_NAME
    },
    server: {
      // Tauri: must match `build.devUrl` in crates/app-core/tauri.conf.json, so fail
      // instead of moving to another port.
      host: 'localhost',
      port: 1420,
      strictPort: true
    },
    dev: {
      // Pick up edits to the shared .env without restarting `tauri dev`.
      watchFiles: { paths: filePaths, type: 'reload-server' }
    },
    output: {
      // Tauri: oldest WebViews supported (WebView2, WKWebView on macOS 11).
      overrideBrowserslist: ['chrome >= 105', 'safari >= 14'],
      // Tauri: debuggable output for `tauri build --debug`.
      minify: !isTauriDebug,
      sourceMap: isTauriDebug
    },
    performance: {
      removeConsole: isTauriDebug ? false : ['log']
    },
    tools: {
      rspack: {
        plugins: [
          vueI18n({ include: [localeFiles] }),
          envMode === 'analyze' &&
            new RsdoctorRspackPlugin({ output: { reportDir: '.rstack/' } })
        ].filter(Boolean)
      }
    }
  };
});

/**
 * Unit tests (Rstest). Inherits plugins, aliases and defines from the app.
 *
 * @see {@link https://rstest.rs/config/ | Rstest Config}
 */
define.test({
  testEnvironment: 'happy-dom',
  include: ['src/**/__tests__/*.spec.ts'],
  setupFiles: ['./tests/setup.ts']
});
