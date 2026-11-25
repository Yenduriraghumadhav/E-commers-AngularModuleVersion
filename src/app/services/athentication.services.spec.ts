import { TestBed } from '@angular/core/testing';
import { AthenticationServices } from './athentication.services';

describe('AthenticationServices', () => {
  let service: AthenticationServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AthenticationServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
