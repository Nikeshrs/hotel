import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Hotelregform } from './hotelregform';

describe('Hotelregform', () => {
  let component: Hotelregform;
  let fixture: ComponentFixture<Hotelregform>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Hotelregform],
    }).compileComponents();

    fixture = TestBed.createComponent(Hotelregform);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
