import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { AddtocardApis } from '../../Productservices/addToCardservice/addtocard-apis';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-to-cart-page',
  standalone: false,
  styleUrl: './add-to-cart-page.css',
  templateUrl: './add-to-cart-page.html',
})
export class AddToCartPage implements OnInit {

  cartData: any = [];
  errMessages: string = "";
  loading: boolean = true;
  isModalOpen: boolean = false;
  isSubmitting: boolean = false;
  orderDetails: any = {
    userEmail: '',
    phoneNumber: '',
    addressLine: '',
    Pincode: '',
  };

  constructor(
    private addtocartApi: AddtocardApis,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.cartDataGetting();
  }

  cartDataGetting(): void {
    this.addtocartApi.gettingAddToCart().subscribe({
      next: (response: any) => {
        const rawProducts = response?.products || [];

        this.cartData = rawProducts.map((item: any) => {
          let points: string[] = [];

          if (Array.isArray(item.bullet_points)) {
            points = item.bullet_points
              .map((i: any) => String(i).replace(/^"|",?$/g, '').trim())
              .filter((i: string) => i.length > 0);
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
        this.cdr.detectChanges();
        this.loading = false
      },
      error: (err) => {
        this.errMessages = err;
        console.log("ADDTOCART error : ", err);
      }
    })
  }


  increaseQuality(product: any): void {
    if (!product.Quality) {
      product.Quality = 1;
    }
    product.Quality = product.Quality + 1;
  }

  decreaseQuality(product: any): void {
    if (!product.Quality) {
      product.Quality = 1;
    }
    if (product.Quality > 1) {
      product.Quality = product.Quality - 1;
    }
  }

  getTotalAmount(): number {
    return this.cartData.reduce((total: any, product: any) => {
      const qty = product.Quality || 1;
      return total + (Number(product.product_price || 0) * qty);
    }, 0);
  }


  openOrderPopup(): void {
    this.isModalOpen = true
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  onSubmit(form: NgForm): void {
    if (form.invalid) return;

    this.isSubmitting = true;

    const products = this.cartData.map((item :any) => {
      const qty = item.Quality || 1;
      const cost = Number(item.product_price) * qty;

      return {
        productId: String(item.product_id), 
        Quality: String(qty),               
        productCost: String(cost)           
      };
    });

    const playload = {
      ...this.orderDetails,
      products
    }

    this.addtocartApi.orderingproduct(playload).subscribe({
      next: ((response) => {
        console.log("resposne : ", response);
        this.router.navigate(["/orderTraking"]);
      }),
      error: ((error) => {
        console.log("error : ", error);
      })
    })

  }

  deleteData(productId: string): void {
    // console.log("productId :", productId);
    this.addtocartApi.DeletingAddToCartData(productId).subscribe({
      next: ((response) => {
        // console.log(response);
        this.cartDataGetting();
      }),
      error: ((err) => {
        // console.log("deleting addtocart data :", err);
      })
    })
  }

}
