import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { EmptyHintComponent } from './empty-hint/empty-hint.component';
import { ErrorRetryComponent } from './error-retry/error-retry.component';
import { LoadingStateComponent } from './loading-state/loading-state.component';
import { PollenRowComponent } from './pollen-row/pollen-row.component';
import { PrimaryButtonComponent } from './primary-button/primary-button.component';
import { SeverityBarComponent } from './severity-bar/severity-bar.component';

const COMPONENTS = [
  PrimaryButtonComponent,
  PollenRowComponent,
  SeverityBarComponent,
  LoadingStateComponent,
  ErrorRetryComponent,
  EmptyHintComponent,
];

@NgModule({
  declarations: [...COMPONENTS],
  imports: [CommonModule, RouterModule],
  exports: [...COMPONENTS],
})
export class UiModule {}
