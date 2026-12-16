import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';
import { PollenLevelPipe } from './pipes/pollen-level.pipe';

const PIPES = [PollenLevelPipe];

@NgModule({
  declarations: [...PIPES],
  imports: [CommonModule, TranslocoModule],
  exports: [...PIPES],
})
export class MetricsModule {}
