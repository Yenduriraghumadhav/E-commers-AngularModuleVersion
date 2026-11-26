import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VendorForgotpassword } from './vendor-forgotpassword';

describe('VendorForgotpassword', () => {
  let component: VendorForgotpassword;
  let fixture: ComponentFixture<VendorForgotpassword>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VendorForgotpassword],
    }).compileComponents();

    fixture = TestBed.createComponent(VendorForgotpassword);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
