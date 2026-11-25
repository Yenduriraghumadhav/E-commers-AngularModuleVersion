import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TotalProductPage } from './total-product-page';

describe('TotalProductPage', () => {
  let component: TotalProductPage;
  let fixture: ComponentFixture<TotalProductPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TotalProductPage],
    }).compileComponents();

    fixture = TestBed.createComponent(TotalProductPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
