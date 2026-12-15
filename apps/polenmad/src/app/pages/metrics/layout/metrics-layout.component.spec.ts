import { TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Store } from '@ngxs/store';
import { of } from 'rxjs';
import { MetricsLayoutComponent } from './metrics-layout.component';

describe('MetricsLayoutComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MetricsLayoutComponent],
      providers: [
        {
          provide: Store,
          useValue: {
            dispatch: () => of(null),
            select: () => of([]),
          },
        },
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(MetricsLayoutComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
