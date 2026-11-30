import { TestBed } from '@angular/core/testing';
import { Userforgotapis } from './userforgotapis';

describe('Userforgotapis', () => {
  let service: Userforgotapis;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Userforgotapis);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
