import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngxs/store';
import {
  CatcherRegionConfigMap,
  PollenCatcherRegionType,
  PollenCategoriesConfigMap,
  PollenCategoryConfig,
  PollenCategoryType,
} from '@polenmad/data-access';
import {
  CompleteOnboarding,
  SetCatcherRegion,
  TogglePollenType,
} from '../../settings/state/settings.actions';
import { SettingsState } from '../../settings/state/settings.state';

const EXCLUDED_TYPES = new Set<PollenCategoryType>(['todos', 'unknown']);

@Component({
  selector: 'polenmad-onboarding-layout',
  templateUrl: './onboarding-layout.component.html',
  styleUrls: ['./onboarding-layout.component.scss'],
  standalone: false,
})
export class OnboardingLayoutComponent {
  step: 1 | 2 = 1;

  readonly categories: PollenCategoryConfig[] = Array.from(
    PollenCategoriesConfigMap.values()
  ).filter((config) => !EXCLUDED_TYPES.has(config.type));

  readonly catcherRegions = Array.from(CatcherRegionConfigMap.values());

  constructor(
    private readonly store: Store,
    private readonly router: Router
  ) {}

  isActive(type: PollenCategoryType): boolean {
    return (
      this.store
        .selectSnapshot(SettingsState.pollenTypes)
        .find((item) => item.type === type)?.active === true
    );
  }

  get hasActiveTypes(): boolean {
    return this.store
      .selectSnapshot(SettingsState.pollenTypes)
      .some((item) => item.active);
  }

  get region(): PollenCatcherRegionType {
    return this.store.selectSnapshot(SettingsState.region);
  }

  toggleType(type: PollenCategoryType) {
    this.store.dispatch(new TogglePollenType(type));
  }

  selectRegion(region: PollenCatcherRegionType) {
    this.store.dispatch(new SetCatcherRegion(region));
  }

  continueToStep2() {
    if (this.hasActiveTypes) {
      this.step = 2;
    }
  }

  finish() {
    this.store.dispatch(new CompleteOnboarding());
    this.router.navigate(['/metrics']);
  }
}
