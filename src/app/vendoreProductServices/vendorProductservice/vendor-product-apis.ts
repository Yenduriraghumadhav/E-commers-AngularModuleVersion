import { HttpClient, HttpErrorResponse, HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { AthenticationServices } from "../../services/athentication.services";
import { catchError, Observable, throwError } from "rxjs";

export interface VendorProductsResponse {
    productDetails: unknown[];
    vendoreEmail: string;
}

@Injectable({
    providedIn : "root"
})
export class VendorProductAPIS {
    private baseUrl = "http://localhost:8000";

    constructor(private http : HttpClient, private router : Router, private authFile : AthenticationServices){}

    vendorProductGETApi(): Observable<VendorProductsResponse> {
        const email = this.authFile.getUserEmail() || "";
        const sellerId = this.authFile.getsellerId() || '';
        const param = new HttpParams().set("email", email).set("seller_id",sellerId);

        return this.http.get<VendorProductsResponse>(`${this.baseUrl}/vendorProductget`, { params : param, withCredentials : true }).pipe(
            catchError((error : HttpErrorResponse) => {
                if(error.status === 401 || error.status === 422){
                    this.router.navigate(["/vendorLogin"]);
                    this.authFile.vendoreLogout();
                    window.location.reload();
                }
                return throwError(() => error);
            })
        )
    }

    vendorproductDELETEApi(productId : string){
        const productIDS = productId.trim();
        const email = this.authFile.getUserEmail() || "";
        const sellerID = this.authFile.getsellerId() || "";
        const param = new HttpParams().set("email",email);
        const body = {
            sellerId : sellerID,
            productId : productIDS
        }

        return this.http.delete(`${this.baseUrl}/vendorProductDelete`,{params : param, body : body, withCredentials : true}).pipe(
            catchError((error : HttpErrorResponse) => {
                if(error.status === 401 || error.status === 422){
                    this.router.navigate(['/vendoLogin']);
                    this.authFile.vendoreLogout();
                    window.location.reload();
                }
                return throwError(() => error);
            })
        )
    }

    vendorEDITApi(vendorData : any, productId : string){
        const productIDNumber = productId.trim();
        const email = this.authFile.getUserEmail() || "";
        const sellerids = this.authFile.getsellerId() || "";
        const param = new HttpParams().set("email",email).set("sellerids",sellerids).set("productId",productIDNumber);
        const body = vendorData;

        return this.http.put(`${this.baseUrl}/vendoreProductedit`,body,{params : param, withCredentials : true}).pipe(
            catchError((error : HttpErrorResponse) => {
                if(error.status === 401 || error.status === 422){
                    this.router.navigate(['/vendorLogin']);
                    this.authFile.vendoreLogout();
                    window.location.reload();
                }
                return throwError(() => error);
            })
        )
    }
}
