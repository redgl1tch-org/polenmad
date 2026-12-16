import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'polenmad-empty-hint',
  templateUrl: './empty-hint.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class EmptyHintComponent {
  @Input() message = 'No hay alergias activas.';
  @Input() actionLabel = 'Ir a Ajustes';
  @Input() actionLink = '/settings';
}
