import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddToCartPage } from './add-to-cart-page';

describe('AddToCartPage', () => {
  let component: AddToCartPage;
  let fixture: ComponentFixture<AddToCartPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddToCartPage],
    }).compileComponents();

    fixture = TestBed.createComponent(AddToCartPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
