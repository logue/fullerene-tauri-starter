import { define } from 'rstack';

/**
 * Workspace root Rstack configuration.
 *
 * Holds the checks run against staged files by `.rstack/hooks/pre-commit`.
 * Build and test settings live in each package's own `rstack.config.ts`.
 *
 * @see {@link https://rstack.rs/guide/git-hooks | Git Hooks}
 */
define.staged({
  '*.{js,ts,vue,mjs,cjs,mts,cts}': ['oxlint --fix', 'oxfmt'],
  '*.{json,jsonc,md,mdx,css,scss,html,yml,yaml}': 'oxfmt'
});
