import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VendoreNavbar } from './vendore-navbar';

describe('VendoreNavbar', () => {
  let component: VendoreNavbar;
  let fixture: ComponentFixture<VendoreNavbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VendoreNavbar],
    }).compileComponents();

    fixture = TestBed.createComponent(VendoreNavbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
