import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Hotellogin } from './hotellogin';

describe('Hotellogin', () => {
  let component: Hotellogin;
  let fixture: ComponentFixture<Hotellogin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Hotellogin],
    }).compileComponents();

    fixture = TestBed.createComponent(Hotellogin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
