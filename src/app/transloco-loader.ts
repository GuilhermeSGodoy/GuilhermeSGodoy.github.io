import { Injectable } from '@angular/core';
import { Translation, TranslocoLoader } from '@jsverse/transloco';

/**
 * Loads translations through dynamic imports so the JSON files are bundled
 * with the app. This works both in the browser and during prerendering,
 * where relative HTTP requests are not available.
 */
@Injectable({ providedIn: 'root' })
export class TranslocoJsonLoader implements TranslocoLoader {
  getTranslation(lang: string): Promise<Translation> {
    return import(`../i18n/${lang}.json`).then((module) => module.default);
  }
}
