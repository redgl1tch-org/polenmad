import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TuiAvatar } from '@taiga-ui/kit';
import { TuiCardLarge } from '@taiga-ui/layout';
import { TuiIcon, TuiHint } from '@taiga-ui/core';
import { TuiTooltip } from '@taiga-ui/kit';

import { MetricCardComponent } from './components/metric-card/metric-card.component';
import { TranslocoModule } from '@jsverse/transloco';
import { PollenLevelPipe } from './pipes/pollen-level.pipe';

const TAIGA_IMPORTS = [TuiCardLarge, TuiAvatar, TuiIcon, TuiTooltip, ...TuiHint];

const COMPONENTS = [MetricCardComponent];
const PIPES = [PollenLevelPipe];

@NgModule({
  declarations: [...COMPONENTS, ...PIPES],
  imports: [CommonModule, ...TAIGA_IMPORTS, TranslocoModule],
  exports: [...COMPONENTS, ...PIPES],
})
export class MetricsModule {}
