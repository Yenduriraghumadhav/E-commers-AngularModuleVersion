import { TestBed } from '@angular/core/testing';
import { VendorePersonalDetailsApis } from './vendore-personal-details-apis';

describe('VendorePersonalDetailsApis', () => {
  let service: VendorePersonalDetailsApis;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VendorePersonalDetailsApis);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
