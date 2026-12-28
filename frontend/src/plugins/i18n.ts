import { createI18n } from 'vue-i18n';

// YAML files are compiled at build time by @intlify/unplugin-vue-i18n.
import en from '@/locales/en.yaml';
import fr from '@/locales/fr.yaml';
import ja from '@/locales/ja.yaml';
import ko from '@/locales/ko.yaml';
import zhHans from '@/locales/zhHans.yaml';
import zhHant from '@/locales/zhHant.yaml';

/**
 * Converts a browser/OS language tag into a locale key of this app.
 *
 * @param language BCP 47 language tag, such as `ja-JP`.
 * @returns Locale key, such as `ja` or `zhHant`.
 */
export const resolveLocale = (language: string): string => {
  const tag = language.toLowerCase();

  if (tag.startsWith('zh')) {
    return /^zh-(?:cn|sg|hans)/.test(tag) ? 'zhHans' : 'zhHant';
  }
  return tag.slice(0, 2) || 'en';
};

/** Vue I18n instance. */
export const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: resolveLocale(navigator.language),
  fallbackLocale: 'en',
  messages: { en, fr, ja, ko, zhHant, zhHans }
});
