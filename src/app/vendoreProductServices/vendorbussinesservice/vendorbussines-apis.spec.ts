import { TestBed } from '@angular/core/testing';
import { VendorbussinesAPIS } from './vendorbussines-apis';

describe('VendorbussinesAPIS', () => {
  let service: VendorbussinesAPIS;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VendorbussinesAPIS);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
