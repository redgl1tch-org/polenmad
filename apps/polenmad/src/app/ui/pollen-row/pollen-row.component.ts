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

  get levelChipClass(): string {
    switch (this.level) {
      case 'very_high':
        return 'bg-sev-very-high text-tinta';
      case 'high':
        return 'bg-sev-high text-tinta';
      case 'medium':
        return 'bg-sev-medium text-tinta';
      case 'low':
        return 'bg-sev-low text-tinta';
      default:
        return 'bg-hoja text-tinta/70';
    }
  }

  onActivate() {
    if (this.isInteractive) {
      this.rowClick.emit();
    }
  }
}
