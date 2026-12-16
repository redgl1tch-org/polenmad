import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { Select, Store } from '@ngxs/store';
import {
  CatcherRegionConfigMap,
  MetricEntry,
  PollenLevelType,
} from '@polenmad/data-access';
import { PollenCategoriesConfigMap } from '@polenmad/data-access';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { SettingsState } from '../../settings/state/settings.state';
import { RetrieveMetrics } from '../state/metrics.actions';
import { MetricsStatus } from '../state/metrics.model';
import { MetricsState } from '../state/metrics.state';

@Component({
  selector: 'polenmad-metrics-layout',
  templateUrl: './metrics-layout.component.html',
  styleUrls: ['./metrics-layout.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class MetricsLayoutComponent implements OnInit {
  @Select(MetricsState.alergies)
  alergies$!: Observable<MetricEntry[]>;

  @Select(MetricsState.status)
  status$!: Observable<MetricsStatus>;

  readonly regionNameKey$ = this.store
    .select(SettingsState.region)
    .pipe(
      map(
        (region) =>
          CatcherRegionConfigMap.get(region)?.name ?? 'CIUU__NAME'
      )
    );

  readonly levels$ = this.store
    .select(MetricsState.alergies)
    .pipe(
      map((entries) =>
        entries.map((entry) => entry.value.polllenGrains.level as PollenLevelType)
      )
    );

  constructor(private readonly store: Store) {}

  ngOnInit(): void {
    this.reload();
  }

  reload() {
    this.store.dispatch(new RetrieveMetrics());
  }

  iconFor(type: MetricEntry['value']['type']): string {
    return (
      PollenCategoriesConfigMap.get(type)?.icon ??
      'assets/img/trees/tree-placeholder.png'
    );
  }

  nameKeyFor(type: MetricEntry['value']['type']): string {
    return PollenCategoriesConfigMap.get(type)?.name ?? 'UNKNOWN__NAME';
  }
}
