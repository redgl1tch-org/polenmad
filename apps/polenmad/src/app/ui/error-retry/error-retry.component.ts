import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';

@Component({
  selector: 'polenmad-error-retry',
  templateUrl: './error-retry.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class ErrorRetryComponent {
  @Input() message = 'No se pudo cargar el parte.';
  @Input() retryLabel = 'Reintentar';
  @Output() retry = new EventEmitter<void>();
}
