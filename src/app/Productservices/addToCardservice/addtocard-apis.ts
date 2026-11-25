import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { AthenticationServices } from '../../services/athentication.services';
import { catchError, Observable, throwError } from 'rxjs';

export interface postingData {
    product_id: string,
    seller_id: string
}

@Injectable({
    providedIn: "root"
})
export class AddtocardApis {
    private baseUrls = "http://localhost:8000";

    constructor(
        private http: HttpClient,
        private routes: Router,
        private athenticatFile: AthenticationServices
    ) {}

    orderingproduct(orderPayload : any):Observable<any>{
        const email = this.athenticatFile.getUserEmail() || "";
        const param = new HttpParams().set("userEmail",email);

        return this.http.post(`${this.baseUrls}/usersorders`, orderPayload,{params : param,withCredentials : true}).pipe(
            catchError((error : HttpErrorResponse) =>{
                if(error.status === 401 || error.status === 422){
                    this.athenticatFile.userlogout();
                    this.routes.navigate(["/userLogin"])
                }
                return throwError(() => error);
            })
        )
    }

    DeletingAddToCartData(poductId : string):Observable<any>{
        const email = this.athenticatFile.getUserEmail() || "";
        const param = new HttpParams().set("userEmail",email).set("productId",poductId);

        return this.http.delete<any>(`${this.baseUrls}/usersDataDelete`,{params : param,withCredentials:true}).pipe(
            catchError((error : HttpErrorResponse) =>{
                if(error.status === 401 || error.status === 422){
                    this.athenticatFile.userlogout();
                    this.routes.navigate(["/userLogin"]);
                }
                return throwError(() => error);
            })
        )

    }

    postingAddToCartData(credentials: postingData): Observable<any> {
        const email = this.athenticatFile.getUserEmail() || "";

        return this.http.post<any>(`${this.baseUrls}/users_ADDTOCART`, credentials,
            {
                params: {userEmail : email}, 
                withCredentials: true
            }
        ).pipe(
            catchError((error : HttpErrorResponse) =>{
                if(error.status === 401 || error.status === 422){
                    this.athenticatFile.userlogout();
                    this.routes.navigate(["/userLogin"]);
                    this.athenticatFile.clearnlocalstorage();
                }
                return throwError(() => error);
            })
        )
    }

    gettingAddToCart(){
        const email = this.athenticatFile.getUserEmail() || "";
        const params = new HttpParams().set("userEmail",email);
        return this.http.get(`${this.baseUrls}/usersGETData`,{
            params : params,
            withCredentials : true
        }).pipe(
            catchError((error : HttpErrorResponse) =>{
                if(error.status === 401 || error.status === 422){
                    this.athenticatFile.userlogout();
                    this.routes.navigate(["/userLogin"])
                    this.athenticatFile.clearnlocalstorage();
                }
                return throwError(() => error)
            })
        )
    }

    

}
