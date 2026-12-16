import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { SettingsState } from '../pages/settings/state/settings.state';

export const onboardingCompleteGuard: CanActivateFn = () => {
  const store = inject(Store);
  const router = inject(Router);
  const complete = store.selectSnapshot(SettingsState.onboardingComplete);
  return complete ? true : router.parseUrl('/onboarding');
};

export const skipOnboardingIfCompleteGuard: CanActivateFn = () => {
  const store = inject(Store);
  const router = inject(Router);
  const complete = store.selectSnapshot(SettingsState.onboardingComplete);
  return complete ? router.parseUrl('/metrics') : true;
};
