import { Injectable } from '@angular/core';
import { Action, Selector, State, StateContext } from '@ngxs/store';
import { MetricsService, PollenLevelType } from '@polenmad/data-access';
import { catchError, EMPTY, tap } from 'rxjs';
import { SettingsStateModel } from '../../settings/state/settings.model';
import { SettingsState } from '../../settings/state/settings.state';
import { RetrieveMetrics } from './metrics.actions';
import { METRICS_STATE__DEFAULTS } from './metrics.defaults';
import { MetricsStateModel } from './metrics.model';

@State({
  name: 'metrics',
  defaults: METRICS_STATE__DEFAULTS,
})
@Injectable()
export class MetricsState {
  @Selector()
  static metrics(state: MetricsStateModel) {
    return state.metrics;
  }

  @Selector()
  static status(state: MetricsStateModel) {
    return state.status;
  }

  @Selector([MetricsState.metrics, SettingsState.pollenTypes])
  static alergies(
    metrics: MetricsStateModel['metrics'],
    pollenTypeSettings: SettingsStateModel['pollenTypes']
  ) {
    const sortLevelCriteria = new Map<PollenLevelType, number>([
      ['very_high', 0],
      ['high', 1],
      ['medium', 2],
      ['low', 3],
    ]);
    const pollenTypes = (pollenTypeSettings ?? [])
      .filter((pollenType) => pollenType.active)
      .map((pollenType) => pollenType.type);
    return (metrics?.entries ?? [])
      .filter((entry) => pollenTypes.includes(entry.value.type))
      .sort((a, b) => {
        const aLevel = sortLevelCriteria.get(a.value.polllenGrains.level) ?? 3;
        const bLevel = sortLevelCriteria.get(b.value.polllenGrains.level) ?? 3;
        return aLevel - bLevel;
      });
  }

  constructor(private readonly metricsService: MetricsService) {}

  @Action(RetrieveMetrics)
  retrieveMetrics(ctx: StateContext<MetricsStateModel>) {
    ctx.patchState({ status: 'loading' });
    return this.metricsService.getMetrics().pipe(
      tap((metrics) => {
        ctx.patchState({ metrics, status: 'success' });
      }),
      // Swallow after patching so NGXS does not surface an unhandled error.
      catchError(() => {
        ctx.patchState({ status: 'error' });
        return EMPTY;
      })
    );
  }
}
