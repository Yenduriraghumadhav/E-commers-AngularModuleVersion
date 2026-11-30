import { TestBed } from '@angular/core/testing';
import { VendorsignupAPIS } from './vendorsignup-apis';

describe('VendorsignupAPIS', () => {
  let service: VendorsignupAPIS;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VendorsignupAPIS);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
