// Requires core PR #1704. Mirrors the migration example in the parser reference.
import { TranslateService, type TranslationLookupResult } from '@ngx-translate/core';

export class StatusTranslateService extends TranslateService {
  protected override lookupTranslation(
    key: string,
    lang?: string,
  ): TranslationLookupResult | undefined {
    if (key === 'status.ok' && lang === undefined) {
      return { translation: 'OK', context: { key, lang: 'en' } };
    }
    return super.lookupTranslation(key, lang);
  }
}
