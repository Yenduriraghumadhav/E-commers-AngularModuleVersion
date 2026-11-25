import { TestBed } from '@angular/core/testing';
import { ProductApis } from './product-apis';

describe('ProductApis', () => {
  let service: ProductApis;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductApis);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
