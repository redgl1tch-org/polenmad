import { PollenMetrics } from '@polenmad/data-access';

export type MetricsStatus = 'idle' | 'loading' | 'success' | 'error';

export interface MetricsStateModel {
  metrics: PollenMetrics;
  status: MetricsStatus;
}
