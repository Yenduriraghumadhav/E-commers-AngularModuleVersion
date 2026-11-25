import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { AthenticationServices } from "../../services/athentication.services";
import { HttpClient, HttpErrorResponse, HttpParams } from "@angular/common/http";
import { catchError, Observable, throwError } from "rxjs";

@Injectable({
    providedIn : "root"
})
export class WishListApi {
    private baseUrl = "http://localhost:8000";
    
    constructor(
        private router : Router,
        private autherFile : AthenticationServices,
        private http : HttpClient
    ){}


    postingWishListData(productId : string):Observable<any>{
        const email = this.autherFile.getUserEmail() || "";
        const param = new HttpParams().set("userEmail",email).set("productId",productId);

        return this.http.post<any>(`${this.baseUrl}/whishList`,null,{params : param,withCredentials : true}).pipe(
            catchError((error : HttpErrorResponse) =>{
                if(error.status === 401 || error.status === 422){
                    this.autherFile.userlogout();
                    this.router.navigate(["/userLogin"])
                }
                return throwError(() => error);
            })
        )
    }

    gettingWishListData():Observable<any>{
        const email = this.autherFile.getUserEmail() || "";
        const param = new HttpParams().set("userEmail",email);

        return this.http.get(`${this.baseUrl}/viewWishList`,{params : param , withCredentials : true}).pipe(
            catchError((error : HttpErrorResponse) =>{
                if(error.status === 401 || error.status === 422){
                    this.autherFile.userlogout();
                    this.router.navigate(["/userLogin"]);
                }
                return throwError(() => error);
            })
        )
    }

    deletingWishListData(productId : string):Observable<any>{
        const email = this.autherFile.getUserEmail() || ""
        const param = new HttpParams().set("userEmail",email).set("productId",productId);

        return this.http.delete(`${this.baseUrl}/wishlistremove`,{params : param , withCredentials : true}).pipe(
            catchError((error : HttpErrorResponse) =>{
                if(error.status === 401 || error.status === 422){
                    this.autherFile.userlogout();
                    this.router.navigate(["/userLogin"]);
                }
                return throwError(() => error);
            })
        )
    }


}