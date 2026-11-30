import { TestBed } from '@angular/core/testing';
import { VendoreForgotpassword } from './vendore-forgotpassword';

describe('VendoreForgotpassword', () => {
  let service: VendoreForgotpassword;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VendoreForgotpassword);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
