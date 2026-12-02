import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { VendorProductAPIS } from '../../vendoreProductServices/vendorProductservice/vendor-product-apis';
import { response } from 'express';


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

export interface ProductEditPayload {
  product_name: string;
  brand_name: string;
  category: string;
  description: string;
  bullet_points: string[];
  product_price: number;
  product_mrp: number | null;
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
  success: string = '';
  productId: string = '';

  editForm: ProductEditPayload = {
    product_name: '',
    brand_name: '',
    category: '',
    description: '',
    bullet_points: [],
    product_price: 0,
    product_mrp: null,
    product_quantity: 0
  }

  constructor(private vendorproduct: VendorProductAPIS, private cbk: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.gettingProductData();
  }

  gettingProductData(): void {
    this.errorMessage = '';
    this.vendorproduct.vendorProductGETApi().subscribe({
      next: ((response: any) => {
        this.productData = response?.productDetails;
        this.cbk.detectChanges();
        console.log("product : ", this.productData);
      }),
      error: ((error: HttpErrorResponse) => {
        const detail = error.error?.detail;
        if (typeof detail === 'string') {
          this.errorMessage = detail;
        } else if (detail && typeof detail.message === 'string') {
          this.errorMessage = detail.suggestion
            ? `${detail.message} ${detail.suggestion}`
            : detail.message;
        } else {
          this.errorMessage = error.message || 'Unable to load vendor products.';
        }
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

  deltetheProduct(productId: string): void {
    console.log("productId : ", productId);
    this.vendorproduct.vendorproductDELETEApi(productId).subscribe({
      next: ((response: any) => {
        this.success = response;
        this.gettingProductData();
        console.log("success : ", this.success);
      }),
      error: ((error) => {
        this.errorMessage = error;
        console.log("error : ", error);
      })
    })
  }

  editVendorProduct(existindData: any): void {
    this.productId = existindData?.product_id;

    this.editForm = {
      product_name: existindData.product_name ?? '',
      brand_name: existindData.brand_name ?? '',
      category: existindData.category ?? '',
      description: existindData.description ?? '',
      bullet_points: existindData.bullet_points ?? '',
      product_price: Number(existindData.product_price ?? 0),
      product_mrp: existindData.product_mrp !== undefined && existindData.product_mrp !== null
        ? Number(existindData.product_mrp)
        : null,
      product_quantity: Number(existindData.product_quantity ?? 0)
    }

    this.vendorproduct.vendorEDITApi(this.editForm,this.productId).subscribe({
      next: ((response: any) => {
        console.log("respone : ", response);
      }),
      error: ((error) => {
        console.log("error : ", error);
      })
    })
  }

}
