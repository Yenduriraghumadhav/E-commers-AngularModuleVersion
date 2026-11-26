import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VendoreDashboard } from './vendore-dashboard';

describe('VendoreDashboard', () => {
  let component: VendoreDashboard;
  let fixture: ComponentFixture<VendoreDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VendoreDashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(VendoreDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
