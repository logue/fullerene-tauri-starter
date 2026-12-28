<script setup lang="ts">
/** Language selector */
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';

import Translate20 from '@carbon/icons/es/translate/20.js';

import { useConfigStore } from '@/store';

/** vue i18n */
const { t, availableLocales } = useI18n();
/** Config store */
const configStore = useConfigStore();

/** Header button, which owns the open state of the panel. */
const button = ref<HTMLElement & { active: boolean }>();
/** Panel holding the locale list. */
const panel = ref<HTMLElement>();

/**
 * Changes the locale and closes the panel.
 *
 * @param locale Locale key.
 */
const changeLocale = (locale: string) => {
  configStore.setLocale(locale);
  panel.value?.removeAttribute('expanded');
  if (button.value) button.value.active = false;
};
</script>

<template>
  <div>
    <cds-header-global-action
      ref="button"
      panel-id="locale-panel"
      :tooltip-text="t('locale')"
    >
      <cds-icon slot="icon" :icon.prop="Translate20" :size.prop="20" />
    </cds-header-global-action>
    <cds-header-panel id="locale-panel" ref="panel" :aria-label="t('locale')">
      <cds-switcher :aria-label="t('locale')">
        <cds-switcher-item
          v-for="lang in availableLocales"
          :key="lang"
          href="#"
          :aria-label="t(lang)"
          :selected.prop="configStore.locale === lang"
          @click.prevent="changeLocale(lang)"
        >
          {{ t(lang) }}
        </cds-switcher-item>
      </cds-switcher>
    </cds-header-panel>
  </div>
</template>

<i18n lang="yaml">
en:
  locale: Locale
  en: 🇺🇸 English
  fr: 🇫🇷 French
  ja: 🇯🇵 Japanese
  ko: 🇰🇷 Korean
  zhHant: 🇹🇼 Traditional Chinese
  zhHans: 🇨🇳 Simplified Chinese
fr:
  locale: Langue
  en: 🇺🇸 Anglais
  fr: 🇫🇷 Français
  ja: 🇯🇵 Japonais
  ko: 🇰🇷 Coréen
  zhHant: 🇹🇼 Chinois traditionnel
  zhHans: 🇨🇳 Chinois simplifié
ja:
  locale: 言語
  en: 🇺🇸 英語
  fr: 🇫🇷 フランス語
  ja: 🇯🇵 日本語
  ko: 🇰🇷 韓国語
  zhHant: 🇹🇼 繁体字中国語
  zhHans: 🇨🇳 簡体字中国語
ko:
  locale: 언어
  en: 🇺🇸 영어
  fr: 🇫🇷 프랑스어
  ja: 🇯🇵 일본어
  ko: 🇰🇷 한국어
  zhHant: 🇹🇼 번체 중국어
  zhHans: 🇨🇳 간체 중국어
zhHant:
  locale: 語言
  en: 🇺🇸 英文
  fr: 🇫🇷 法文
  ja: 🇯🇵 日文
  ko: 🇰🇷 韓文
  zhHant: 🇹🇼 繁體中文
  zhHans: 🇨🇳 簡體中文
zhHans:
  locale: 语言
  en: 🇺🇸 英语
  fr: 🇫🇷 法语
  ja: 🇯🇵 日语
  ko: 🇰🇷 韩语
  zhHant: 🇹🇼 繁体中文
  zhHans: 🇨🇳 简体中文
</i18n>
