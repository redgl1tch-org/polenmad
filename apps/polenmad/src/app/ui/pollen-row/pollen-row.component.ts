import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { PollenLevelType } from '@polenmad/data-access';

@Component({
  selector: 'polenmad-pollen-row',
  templateUrl: './pollen-row.component.html',
  styleUrls: ['./pollen-row.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class PollenRowComponent {
  @Input() name = '';
  @Input() scientificName?: string;
  @Input() iconSrc = '';
  @Input() level?: PollenLevelType;
  @Input() levelLabel = '';
  @Input() selected?: boolean;
  @Output() rowClick = new EventEmitter<void>();

  get isInteractive() {
    return this.selected !== undefined;
  }

  get levelClass(): string {
    switch (this.level) {
      case 'very_high':
        return 'text-muy-alto';
      case 'high':
        return 'text-polen';
      case 'medium':
        return 'text-azul';
      default:
        return 'text-tinta/55';
    }
  }

  onActivate() {
    if (this.isInteractive) {
      this.rowClick.emit();
    }
  }
}
