import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { PollenLevelType } from '@polenmad/data-access';
import {
  buildSeveritySegments,
  SeveritySegment,
} from './severity-segments';

@Component({
  selector: 'polenmad-severity-bar',
  templateUrl: './severity-bar.component.html',
  styleUrls: ['./severity-bar.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class SeverityBarComponent {
  segments: SeveritySegment[] = [];

  @Input() set levels(value: PollenLevelType[] | null | undefined) {
    this.segments = buildSeveritySegments(value ?? []);
  }
}
