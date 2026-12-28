import { defineStore } from 'pinia';
import { computed, type Ref, ref, watch } from 'vue';

import { i18n } from '@/plugins/i18n';

/** BCP 47 tags for locale keys that are not valid tags themselves. */
const HTML_LANG: Record<string, string> = {
  zhHans: 'zh-Hans',
  zhHant: 'zh-Hant'
};

/** Config Store (saved in localStorage) */
const useConfigStore = defineStore(
  'config',
  () => {
    /** Dark Theme mode */
    const theme: Ref<boolean> = ref(
      window.matchMedia('(prefers-color-scheme: dark)').matches
    );

    /** Current locale, shared with vue-i18n. */
    const locale: Ref<string> = ref(i18n.global.locale.value);

    /** Carbon theme class for the root element. */
    const themeClass = computed(() =>
      theme.value ? 'cds--g100' : 'cds--white'
    );

    watch(
      locale,
      value => {
        i18n.global.locale.value = value as typeof i18n.global.locale.value;
        document.documentElement.lang = HTML_LANG[value] ?? value;
      },
      { immediate: true }
    );

    watch(
      themeClass,
      (value, previous) => {
        const { classList } = document.documentElement;
        if (previous) classList.remove(previous);
        classList.add(value);
      },
      { immediate: true }
    );

    /** Toggle Dark/Light mode */
    const toggleTheme = () => (theme.value = !theme.value);

    /**
     * Set Locale.
     *
     * @param value Locale key.
     */
    const setLocale = (value: string) => (locale.value = value);

    return { theme, themeClass, locale, toggleTheme, setLocale };
  },
  { persist: { pick: ['theme', 'locale'] } }
);

export { useConfigStore };
