import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ProductApis } from '../../Productservices/product-apis';
import { Router } from '@angular/router';
import { AddtocardApis } from '../../Productservices/addToCardservice/addtocard-apis';
import { WishListApi } from '../../Productservices/Productservices/wish-list-api';


@Component({
  selector: 'app-total-product-page',
  standalone: false,
  styleUrl: './total-product-page.css',
  templateUrl: './total-product-page.html',
})
export class TotalProductPage implements OnInit {

  products: any[] = [];
  loading: boolean = true;
  errormessage: string = "";
  wishlistMessages: { [productId: string]: string } = {};
  searchText = '';
  displayedProducts: any[] = [];

  constructor(
    private productapis: ProductApis,
    private routes: Router,
    private cdr: ChangeDetectorRef,
    private addTocartapi: AddtocardApis,
    private wishlistapi: WishListApi
  ) { }

  ngOnInit(): void {
    this.loadingData();
  }

  wishlistData(productId: string): void {
    this.wishlistapi.postingWishListData(productId).subscribe({
      next: (response: any) => {
        this.wishlistMessages[productId] = response?.message || 'Added to wishlist';
      },
      error: (err) => {
        this.wishlistMessages[productId] = err?.error?.detail || 'Failed to add';
      }
    })
  }

  loadingData(): void {
    this.loading = true;
    this.productapis.gettingProducts().subscribe({
      next: (response: any) => {
        const rawProducts = response?.products || [];

        this.products = rawProducts.map((item: any) => {
          let points: string[] = [];

          if (Array.isArray(item.bullet_points)) {
            points = item.bullet_points
              .map((bp: any) => String(bp).replace(/^"|",?$/g, '').trim())
              .filter((bp: string) => bp.length > 0);
          } else if (typeof item.bullet_points === 'string') {
            points = item.bullet_points
              .split('\n')
              .map((line: string) => line.replace(/^[•\-]\s*/, '').trim())
              .filter((line: string) => line.length > 0);
          }

          return {
            ...item,
            bullet_points: points
          };
        });
        this.displayedProducts = [...this.products];
        this.cdr.detectChanges();
        this.loading = false;
      },
      error: (err) => {
        console.log("while getting the products error : ", err);
        this.errormessage = err.error?.detail || 'Unable to load products.';
        this.displayedProducts = [];
        this.loading = false;
      }
    })

  }

  submitData(product: any): void {
    const payload = {
      product_id: product.product_id,
      seller_id: product.seller_id
    };

    this.addTocartapi.postingAddToCartData(payload).subscribe({
      next: ((response) => {
        product.isAddedToCart = true;
        this.cdr.detectChanges();
      }),
      error: ((err) => {
        console.log("error : ", err);
      })
    })
  }

  searchProducts(): void {
    const query = this.searchText.trim().toLowerCase();

    if (!Array.isArray(this.products)) {
      this.displayedProducts = [];
      return;
    }

    if (!query) {
      this.displayedProducts = [...this.products];
      return;
    }

    const matchingCategories: any[] = [];
    const otherProducts: any[] = [];

    for (const item of this.products) {
      const categorys = String(item?.category ?? '').toLowerCase();

      if (categorys.includes(query)) {
        matchingCategories.push(item);
      } else {
        otherProducts.push(item);
      }
    }

    this.displayedProducts = [...matchingCategories, ...otherProducts];
  }

}
