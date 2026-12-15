import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MetricCardComponent } from './metric-card.component';
import { PollenLevelPipe } from '../../pipes/pollen-level.pipe';
import { TranslocoService } from '@jsverse/transloco';
import { MetricEntry } from '@polenmad/data-access';

describe('MetricCardComponent', () => {
  let component: MetricCardComponent;
  let fixture: ComponentFixture<MetricCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MetricCardComponent, PollenLevelPipe],
      providers: [
        {
          provide: TranslocoService,
          useValue: { translate: (key: string) => key },
        },
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MetricCardComponent);
    component = fixture.componentInstance;
    component.entry = {
      lastUpdated: Date.now(),
      value: {
        type: 'poac',
        polllenGrains: {
          count: 1,
          units: 'gp/m³',
          level: 'low',
        },
      },
    } as unknown as MetricEntry;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
