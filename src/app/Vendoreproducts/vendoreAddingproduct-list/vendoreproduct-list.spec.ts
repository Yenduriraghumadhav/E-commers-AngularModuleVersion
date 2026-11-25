import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VendoreproductList } from './vendoreproduct-list';

describe('VendoreproductList', () => {
  let component: VendoreproductList;
  let fixture: ComponentFixture<VendoreproductList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VendoreproductList],
    }).compileComponents();

    fixture = TestBed.createComponent(VendoreproductList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
