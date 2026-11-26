import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VendorSignUp } from './vendor-sign-up';

describe('VendorSignUp', () => {
  let component: VendorSignUp;
  let fixture: ComponentFixture<VendorSignUp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VendorSignUp],
    }).compileComponents();

    fixture = TestBed.createComponent(VendorSignUp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
