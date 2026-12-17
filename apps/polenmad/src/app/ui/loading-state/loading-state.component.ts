import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'polenmad-loading-state',
  template: `<p class="rounded-3xl bg-petalo px-5 py-8 text-sm text-tinta/60 shadow-sm shadow-tinta/5">Cargando el parte…</p>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class LoadingStateComponent {}
