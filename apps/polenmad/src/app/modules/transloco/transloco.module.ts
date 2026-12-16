import { PlatformLocation } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import {
  DefaultFallbackStrategy,
  DefaultInterceptor,
  DefaultMissingHandler,
  DefaultTranspiler,
  TRANSLOCO_CONFIG,
  TRANSLOCO_FALLBACK_STRATEGY,
  TRANSLOCO_INTERCEPTOR,
  TRANSLOCO_LOADER,
  TRANSLOCO_MISSING_HANDLER,
  TRANSLOCO_SCOPE,
  TRANSLOCO_TRANSPILER,
  Translation,
  TranslocoLoader,
  TranslocoLoaderData,
  TranslocoModule,
  translocoConfig,
} from '@jsverse/transloco';
import { Injectable, NgModule, inject } from '@angular/core';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class TranslocoHttpLoader implements TranslocoLoader {
  private readonly http = inject(HttpClient);
  private readonly platformLocation = inject(PlatformLocation);

  getTranslation(lang: string, _data?: TranslocoLoaderData) {
    const base = this.platformLocation.getBaseHrefFromDOM().replace(/\/$/, '');
    return this.http.get<Translation>(`${base}/assets/i18n/${lang}.json`);
  }
}

@NgModule({
  exports: [TranslocoModule],
  providers: [
    {
      provide: TRANSLOCO_CONFIG,
      useValue: translocoConfig({
        availableLangs: ['en', 'es'],
        defaultLang: 'es',
        fallbackLang: 'es',
        reRenderOnLangChange: true,
        prodMode: environment.production,
      }),
    },
    { provide: TRANSLOCO_LOADER, useClass: TranslocoHttpLoader },
    { provide: TRANSLOCO_TRANSPILER, useClass: DefaultTranspiler },
    { provide: TRANSLOCO_MISSING_HANDLER, useClass: DefaultMissingHandler },
    { provide: TRANSLOCO_INTERCEPTOR, useClass: DefaultInterceptor },
    {
      provide: TRANSLOCO_FALLBACK_STRATEGY,
      useClass: DefaultFallbackStrategy,
      deps: [TRANSLOCO_CONFIG],
    },
    { provide: TRANSLOCO_SCOPE, useValue: 'pollen', multi: true },
    { provide: TRANSLOCO_SCOPE, useValue: 'settings', multi: true },
    { provide: TRANSLOCO_SCOPE, useValue: 'about', multi: true },
    { provide: TRANSLOCO_SCOPE, useValue: 'onboarding', multi: true },
  ],
})
export class TranslocoRootModule {}
