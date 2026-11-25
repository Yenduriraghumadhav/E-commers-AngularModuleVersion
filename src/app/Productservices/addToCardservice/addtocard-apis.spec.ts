import { TestBed } from '@angular/core/testing';
import { AddtocardApis } from './addtocard-apis';

describe('AddtocardApis', () => {
  let service: AddtocardApis;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AddtocardApis);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
