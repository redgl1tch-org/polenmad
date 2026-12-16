import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PrimaryButtonComponent } from './primary-button.component';

describe('PrimaryButtonComponent', () => {
  let component: PrimaryButtonComponent;
  let fixture: ComponentFixture<PrimaryButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PrimaryButtonComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(PrimaryButtonComponent);
    component = fixture.componentInstance;
    component.label = 'Continuar';
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('does not emit when disabled', () => {
    const spy = jest.fn();
    component.pressed.subscribe(spy);
    component.disabled = true;
    component.onClick();
    expect(spy).not.toHaveBeenCalled();
  });

  it('emits when enabled', () => {
    const spy = jest.fn();
    component.pressed.subscribe(spy);
    component.onClick();
    expect(spy).toHaveBeenCalled();
  });
});
