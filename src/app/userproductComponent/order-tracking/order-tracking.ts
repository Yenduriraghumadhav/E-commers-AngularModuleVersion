import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { UserOrdersTraking } from '../../Productservices/orderTraking/user-orders-traking';
import { forkJoin } from 'rxjs';
import { it } from 'node:test';

@Component({
  selector: 'app-order-tracking',
  standalone: false,
  styleUrl: './order-tracking.css',
  templateUrl: './order-tracking.html',
})
export class OrderTracking implements OnInit {
  lazyLoading: boolean = true;
  errorMessage: string = "";
  combinedOrders: any[] = [];

  constructor(private orders: UserOrdersTraking, private cbk: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.loadOrderData();
  }

  loadOrderData(): void {
    forkJoin({
      products: this.orders.GettingTrakingOrdersDetails(),
      trakingData: this.orders.TrakingOrderDetails()
    }).subscribe({
      next: ({ products, trakingData }) => {

        const productList = products?.productDetails || [];
        const trakingList = trakingData?.productDetails || [];

        this.combinedOrders = productList.map((product: any) => {
          const matchedTraking = trakingList.find(
            (track: any) => track.orderId === product.order_id
          );
          return {
            ...product,
            trakingInfo: matchedTraking || null
          }
        });
        this.cbk.detectChanges();
        console.log("conining Data : ", this.combinedOrders);
      },
      error: (error) => {
        console.log("error : ", error);
        this.errorMessage = error;
      }
    })
  }


  orderCancel(orderId: string, productId: string): void {
    const deleteingDta = {
      productId: productId,
      orderId: orderId
    }
    console.log("delete : ", deleteingDta);
    this.lazyLoading = true;

    this.orders.CancelingOrders(deleteingDta).subscribe({
      next: ((response) => {
        console.log("response : ", response);
        this.loadOrderData();
        this.lazyLoading = false;
      }),
      error: ((error) => {
        this.lazyLoading = true;
        console.log("error : ", error);
        this.lazyLoading = false;
      })
    })
  }

}
