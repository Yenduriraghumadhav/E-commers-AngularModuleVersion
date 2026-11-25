import { TestBed } from '@angular/core/testing';
import { UserDetailApis } from './user-detail-apis';

describe('UserDetailApis', () => {
  let service: UserDetailApis;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserDetailApis);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
