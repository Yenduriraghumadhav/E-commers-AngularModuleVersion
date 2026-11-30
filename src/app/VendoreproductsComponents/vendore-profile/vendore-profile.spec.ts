import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VendoreProfile } from './vendore-profile';

describe('VendoreProfile', () => {
  let component: VendoreProfile;
  let fixture: ComponentFixture<VendoreProfile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VendoreProfile],
    }).compileComponents();

    fixture = TestBed.createComponent(VendoreProfile);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
