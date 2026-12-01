import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { VendorProductAPIS } from '../../vendoreProductServices/vendorProductservice/vendor-product-apis';


export interface VendorProductItem {
  product_id: string | number;
  product_name: string;
  brand_name: string;
  category: string;
  description: string;
  bullet_points?: string[] | string;
  product_price: number;
  product_mrp: number;
  product_quantity: number;
}
@Component({
  selector: 'app-vendore-dashboard',
  standalone: false,
  styleUrl: './vendore-dashboard.css',
  templateUrl: './vendore-dashboard.html',
})
export class VendoreDashboard implements OnInit {
  productData: any[] = [];
  errorMessage: string = "";

  constructor(private vendorproduct: VendorProductAPIS, private cbk : ChangeDetectorRef) { }

  ngOnInit(): void {
    this.gettingProductData();
  }

  gettingProductData(): void {
    this.vendorproduct.vendorProductGETApi().subscribe({
      next: ((response: any) => {
        this.productData = response?.productDetails;
        this.cbk.detectChanges();
        console.log("product : ", this.productData);
      }),
      error: ((error) => {
        this.errorMessage = error;
        console.log("error : ", error);
      })
    })
  }

  getBullets(bullets: unknown): string[] {
    if (Array.isArray(bullets)) {
      return bullets.map((item) => String(item));
    }
    if (typeof bullets === 'string' && bullets.trim().length > 0) {
      return bullets
        .split(/\r?\n|\|/)
        .map((s) => s.trim())
        .filter(Boolean);
    }
    return [];
  }

  trackByProductId(index: number, item: any): string | number {
    return item?.product_id ?? index;
  }

}
