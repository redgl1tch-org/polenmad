import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PollenRowComponent } from './pollen-row.component';

describe('PollenRowComponent', () => {
  let component: PollenRowComponent;
  let fixture: ComponentFixture<PollenRowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PollenRowComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(PollenRowComponent);
    component = fixture.componentInstance;
    component.name = 'Gramíneas';
    component.iconSrc = 'assets/img/trees/poac.png';
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('emits rowClick when interactive', () => {
    const spy = jest.fn();
    component.selected = false;
    component.rowClick.subscribe(spy);
    component.onActivate();
    expect(spy).toHaveBeenCalled();
  });
});
