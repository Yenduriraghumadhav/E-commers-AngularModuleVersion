import { TestBed } from '@angular/core/testing';
import { AddingNewProducytApis } from './adding-new-producyt-apis';

describe('AddingNewProducytApis', () => {
  let service: AddingNewProducytApis;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AddingNewProducytApis);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
