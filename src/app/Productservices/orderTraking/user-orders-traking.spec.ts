import { TestBed } from '@angular/core/testing';
import { UserOrdersTraking } from './user-orders-traking';

describe('UserOrdersTraking', () => {
  let service: UserOrdersTraking;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserOrdersTraking);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
