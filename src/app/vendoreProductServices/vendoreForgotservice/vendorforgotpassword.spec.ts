import { TestBed } from '@angular/core/testing';
import { Vendorforgotpassword } from './vendorforgotpassword';

describe('Vendorforgotpassword', () => {
  let service: Vendorforgotpassword;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Vendorforgotpassword);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
