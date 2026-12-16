import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';

@Component({
  selector: 'polenmad-primary-button',
  templateUrl: './primary-button.component.html',
  styleUrls: ['./primary-button.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class PrimaryButtonComponent {
  @Input() label = '';
  @Input() disabled = false;
  @Output() pressed = new EventEmitter<void>();

  onClick() {
    if (!this.disabled) {
      this.pressed.emit();
    }
  }
}
