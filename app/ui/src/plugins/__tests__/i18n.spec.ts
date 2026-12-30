import { describe, expect, it } from 'rstack/test';

import { resolveLocale } from '../i18n';

describe('resolveLocale', () => {
  it.each([
    ['en-US', 'en'],
    ['ja', 'ja'],
    ['zh-CN', 'zhHans'],
    ['zh-Hans-SG', 'zhHans'],
    ['zh-TW', 'zhHant'],
    ['zh-Hant-HK', 'zhHant']
  ])('maps %s to %s', (language, expected) => {
    expect(resolveLocale(language)).toBe(expected);
  });
});
