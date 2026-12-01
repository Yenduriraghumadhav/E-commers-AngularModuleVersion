import { TestBed } from '@angular/core/testing';
import { VendorProductAPIS } from './vendor-product-apis';

describe('VendorProductAPIS', () => {
  let service: VendorProductAPIS;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VendorProductAPIS);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
