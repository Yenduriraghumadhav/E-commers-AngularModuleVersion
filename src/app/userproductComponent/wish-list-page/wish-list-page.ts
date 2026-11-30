import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { AthenticationServices } from '../../services/athentication.services';
import { AddtocardApis } from '../../Productservices/addToCardservice/addtocard-apis';
import { WishListApi } from '../../Productservices/Productservices/wish-list-api';

@Component({
  selector: 'app-wish-list-page',
  standalone: false,
  styleUrl: './wish-list-page.css',
  templateUrl: './wish-list-page.html',
})
export class WishListPage implements OnInit {
  lazyloading: boolean = true
  errorMessage: string = "";
  wishlistData: any = [];
  responseData : string = "";


  constructor(
    private wishlistAPi: WishListApi,
    private detection : ChangeDetectorRef,
    private addTOCartApi : AddtocardApis
    ) { }

  ngOnInit(): void {
    this.gettingWISHLISTDATA();

  }

  gettingWISHLISTDATA(): void {
    this.lazyloading = true;
    this.wishlistAPi.gettingWishListData().subscribe({
      next: (response: any) => {
        const rawProducts = response?.wishList || [];

        this.wishlistData = rawProducts.map((item: any) => {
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
        this.detection.detectChanges();
        this.lazyloading = false
      },
      error: (err) => {
        this.errorMessage = err;
      }
    })
  }

  // addtocartFunction(): void{
  //   this.addTOCartApi.postingAddToCartData().subscribe({
  //     next : ((response) =>{
  //       console.log("response : ",response);
  //     }),
  //     error : ((error) =>{
  //       console.log("error : ",error);
  //     })
  //   })
  // }


  deleteProductData(productId : string): void{
    this.wishlistAPi.deletingWishListData(productId).subscribe({
      next : ((response) =>{
        console.log("response : " , response);
        // this.responseData = response;
        this.gettingWISHLISTDATA();
      }),
      error : ((error) =>{
        console.log("wishlist error : ",error);
        this.errorMessage = error;
      })
    })
  }

}
