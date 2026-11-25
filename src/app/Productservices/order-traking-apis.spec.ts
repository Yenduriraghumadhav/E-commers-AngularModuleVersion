import { TestBed } from '@angular/core/testing';
import { OrderTrakingApis } from './order-traking-apis';

describe('OrderTrakingApis', () => {
  let service: OrderTrakingApis;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OrderTrakingApis);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
