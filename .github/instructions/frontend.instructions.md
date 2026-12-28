---
description: 'Use when writing Vue 3 components, composables, stores, or TypeScript code in the frontend. Covers Carbon Web Components, Pinia state management, vue-i18n, Tauri API calls, and project-specific conventions.'
applyTo: 'frontend/src/**'
---

# Frontend Conventions

## Component Patterns (Vue 3 + Carbon)

- Use **Composition API with `<script setup lang="ts">`** — no Options API.
- Carbon custom elements (`cds-*`) are registered in `frontend/src/plugins/carbon.ts`; add new ones there.
- Import icons from `@carbon/icons/es/<name>/<size>.js` and render them with `<cds-icon>`.
- Pass booleans, numbers and objects with `.prop`.

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';

import Add16 from '@carbon/icons/es/add/16.js';

const { t } = useI18n();
</script>

<template>
  <cds-button :disabled.prop="false">
    {{ t('section.add') }}
    <cds-icon slot="icon" :icon.prop="Add16" />
  </cds-button>
</template>
```

## i18n — All 6 Locales Required

Every UI string must exist for **all 6 locales** (`en`, `ja`, `fr`, `ko`, `zhHans`, `zhHant`), in the component's `<i18n>` block or `frontend/src/locales/*.yaml`. Never hard-code display text.

```typescript
// In component
const { t } = useI18n();
t('mySection.myKey');
```

Add the keys for all 6 locales before committing.

## Tauri API Calls

```typescript
import { invoke } from '@tauri-apps/api/core';

// Always type the return value
const result = await invoke<string>('command_name', { param: 'value' });
```

Listen for backend events via `useLogger` composable (already set up in `frontend/src/composables/useLogger.ts`). Avoid calling `listen()` directly in components.

## State Management (Pinia)

| Store         | Location                            | Usage                                         |
| ------------- | ----------------------------------- | --------------------------------------------- |
| `ConfigStore` | `frontend/src/store/ConfigStore.ts` | Theme, locale — **persisted** to localStorage |
| `GlobalStore` | `frontend/src/store/GlobalStore.ts` | Loading, progress, toast messages — transient |

```typescript
import { useGlobalStore } from '@/store';
const globalStore = useGlobalStore();
globalStore.setLoading(true);
globalStore.setMessage('Done', 'success'); // info | success | warning | error
```

## Composables

Add new composables to `frontend/src/composables/` following the `use*` naming convention. Each composable should isolate a single concern.

Existing composables:

- `useFileSystem.ts` — open/save dialogs via Tauri fs plugin
- `useLogger.ts` — subscribes to backend log events
- `useNotification.ts` — system notifications

## Notifications

```typescript
import { useNotification } from '@/composables/useNotification';
// The titles live in the global locale files.
const { t } = useI18n({ useScope: 'global' });
const notification = useNotification(t);
notification.success(t('message.done'));
notification.error(t('message.failed'));
```

## pnpm Scoping

Run frontend-only commands with `pnpm --filter frontend <cmd>`. Never run `pnpm` at repo root for frontend-specific tasks.

## Path Aliases

Use `@/` for `frontend/src/` in all imports:

```typescript
import MyComponent from '@/components/MyComponent.vue';
import { useGlobalStore } from '@/store';
```
