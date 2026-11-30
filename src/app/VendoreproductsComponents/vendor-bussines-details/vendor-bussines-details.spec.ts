import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VendorBussinesDetails } from './vendor-bussines-details';

describe('VendorBussinesDetails', () => {
  let component: VendorBussinesDetails;
  let fixture: ComponentFixture<VendorBussinesDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VendorBussinesDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(VendorBussinesDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
