import { TestBed } from '@angular/core/testing';
import { Router, UrlTree } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { NgxsModule, Store } from '@ngxs/store';
import { SETTINGS_STATE__DEFAULTS } from '../pages/settings/state/settings.defaults';
import { SettingsState } from '../pages/settings/state/settings.state';
import {
  onboardingCompleteGuard,
  skipOnboardingIfCompleteGuard,
} from './onboarding-complete.guard';

describe('onboardingCompleteGuard', () => {
  let store: Store;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        NgxsModule.forRoot([SettingsState]),
        RouterTestingModule.withRoutes([]),
      ],
    });
    store = TestBed.inject(Store);
    router = TestBed.inject(Router);
  });

  it('allows metrics when onboardingComplete is true', () => {
    store.reset({
      settings: { ...SETTINGS_STATE__DEFAULTS, onboardingComplete: true },
    });
    const result = TestBed.runInInjectionContext(() =>
      onboardingCompleteGuard({} as never, {} as never)
    );
    expect(result).toBe(true);
  });

  it('redirects to /onboarding when incomplete', () => {
    store.reset({
      settings: { ...SETTINGS_STATE__DEFAULTS, onboardingComplete: false },
    });
    const result = TestBed.runInInjectionContext(() =>
      onboardingCompleteGuard({} as never, {} as never)
    );
    expect(result).toBeInstanceOf(UrlTree);
    expect(router.serializeUrl(result as UrlTree)).toBe('/onboarding');
  });

  it('skipOnboardingIfCompleteGuard redirects to metrics when complete', () => {
    store.reset({
      settings: { ...SETTINGS_STATE__DEFAULTS, onboardingComplete: true },
    });
    const result = TestBed.runInInjectionContext(() =>
      skipOnboardingIfCompleteGuard({} as never, {} as never)
    );
    expect(result).toBeInstanceOf(UrlTree);
    expect(router.serializeUrl(result as UrlTree)).toBe('/metrics');
  });
});
