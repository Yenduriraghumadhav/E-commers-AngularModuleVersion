import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VendoreMultipuleAddingProducts } from './vendore-multipule-adding-products';

describe('VendoreMultipuleAddingProducts', () => {
  let component: VendoreMultipuleAddingProducts;
  let fixture: ComponentFixture<VendoreMultipuleAddingProducts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VendoreMultipuleAddingProducts],
    }).compileComponents();

    fixture = TestBed.createComponent(VendoreMultipuleAddingProducts);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
