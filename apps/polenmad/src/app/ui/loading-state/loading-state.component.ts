import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'polenmad-loading-state',
  template: `<p class="py-8 text-sm text-tinta/60">Cargando el parte…</p>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class LoadingStateComponent {}
