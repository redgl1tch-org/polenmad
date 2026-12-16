import { TestBed } from '@angular/core/testing';
import { NgxsModule, Store } from '@ngxs/store';
import {
  CompleteOnboarding,
  TogglePollenType,
} from './settings.actions';
import { SettingsState } from './settings.state';

describe('SettingsState', () => {
  let store: Store;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [NgxsModule.forRoot([SettingsState])],
    });
    store = TestBed.inject(Store);
  });

  it('defaults onboardingComplete to false', () => {
    expect(store.selectSnapshot(SettingsState.onboardingComplete)).toBe(false);
  });

  it('CompleteOnboarding sets onboardingComplete true', () => {
    store.dispatch(new CompleteOnboarding());
    expect(store.selectSnapshot(SettingsState.onboardingComplete)).toBe(true);
  });

  it('TogglePollenType still toggles active flag', () => {
    store.dispatch(new TogglePollenType('poac'));
    expect(store.selectSnapshot(SettingsState.pollenTypes)[0]).toEqual({
      type: 'poac',
      active: true,
    });
  });

  it('treats missing onboardingComplete as false', () => {
    store.reset({
      settings: {
        pollenTypes: [],
        region: 'ciuu',
      },
    });
    expect(store.selectSnapshot(SettingsState.onboardingComplete)).toBe(false);
  });
});
