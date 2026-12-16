import { Component } from '@angular/core';
import { Store } from '@ngxs/store';
import {
  CatcherRegionConfigMap,
  PollenCatcherRegionType,
  PollenCategoriesConfigMap,
  PollenCategoryConfig,
  PollenCategoryType,
} from '@polenmad/data-access';
import { SetCatcherRegion, TogglePollenType } from '../state/settings.actions';
import { SettingsState } from '../state/settings.state';

const EXCLUDED_TYPES = new Set<PollenCategoryType>(['todos', 'unknown']);

export type SettingsTab = 'pollen' | 'region';

@Component({
  selector: 'polenmad-settings-layout',
  templateUrl: './settings-layout.component.html',
  styleUrls: ['./settings-layout.component.scss'],
  standalone: false,
})
export class SettingsLayoutComponent {
  activeTab: SettingsTab = 'pollen';

  readonly categories: PollenCategoryConfig[] = Array.from(
    PollenCategoriesConfigMap.values()
  ).filter((config) => !EXCLUDED_TYPES.has(config.type));

  readonly catcherRegions = Array.from(CatcherRegionConfigMap.values());

  constructor(private readonly store: Store) {}

  selectTab(tab: SettingsTab) {
    this.activeTab = tab;
  }

  isActive(type: PollenCategoryType): boolean {
    return (
      this.store
        .selectSnapshot(SettingsState.pollenTypes)
        .find((item) => item.type === type)?.active === true
    );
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
}
