import { TestBed } from '@angular/core/testing';
import { VendoreSignup } from './vendore-signup';

describe('VendoreSignup', () => {
  let service: VendoreSignup;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VendoreSignup);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
