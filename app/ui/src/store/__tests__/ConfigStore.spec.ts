import { createPinia, setActivePinia } from 'pinia';
import { nextTick } from 'vue';

import { beforeEach, describe, expect, it } from 'rstack/test';

import { i18n } from '@/plugins/i18n';

import { useConfigStore } from '../ConfigStore';

beforeEach(() => {
  setActivePinia(createPinia());
});

describe('ConfigStore', () => {
  it('switches the Carbon theme class on the root element', async () => {
    const store = useConfigStore();
    store.theme = false;
    await nextTick();
    expect(document.documentElement.classList.contains('cds--white')).toBe(
      true
    );

    store.toggleTheme();
    await nextTick();
    expect(document.documentElement.classList.contains('cds--g100')).toBe(true);
    expect(document.documentElement.classList.contains('cds--white')).toBe(
      false
    );
  });

  it('applies the locale to vue-i18n and the document', async () => {
    useConfigStore().setLocale('zhHant');
    await nextTick();

    expect(i18n.global.locale.value).toBe('zhHant');
    expect(document.documentElement.lang).toBe('zh-Hant');
  });
});
