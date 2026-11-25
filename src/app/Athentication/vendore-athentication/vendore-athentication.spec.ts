import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VendoreAthentication } from './vendore-athentication';

describe('VendoreAthentication', () => {
  let component: VendoreAthentication;
  let fixture: ComponentFixture<VendoreAthentication>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VendoreAthentication],
    }).compileComponents();

    fixture = TestBed.createComponent(VendoreAthentication);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
