import { AthenticationServices } from '../../services/athentication.services';
import { catchError, Observable, pipe, throwError } from 'rxjs';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Router } from '@angular/router';
import { Injectable } from '@angular/core';

@Injectable({
    providedIn : "root"
})
export class UserOrdersTraking {

    private baseUrl = 'http://localhost:8000';

    constructor(private authserviceFile: AthenticationServices, private router: Router, private http: HttpClient) { }

    GettingTrakingOrdersDetails(): Observable<any> {
        const email = this.authserviceFile.getUserEmail() || "";
        const param = new HttpParams().set("userEmail",email);

        return this.http.get(`${this.baseUrl}/viewOrders`,{params : param ,withCredentials : true}).pipe(
            catchError((error: HttpErrorResponse) => {
                this.authserviceFile.userlogout();
                if (error.status === 401 || error.status === 422) {
                    this.router.navigate(["/userLogin"])
                }
                return throwError(() => error);
            })
        )
    }

    TrakingOrderDetails():Observable<any>{
        const  email = this.authserviceFile.getUserEmail() || "";
        const role = this.authserviceFile.getRole() || "";
        const param = new HttpParams().set("email",email).set("role",role);
        
        return this.http.get(`${this.baseUrl}/trakingUserOrder`,{params : param , withCredentials : true}).pipe(
            catchError((error : HttpErrorResponse) =>{
                if(error.status === 401 || error.status === 422){
                    this.authserviceFile.userlogout();
                    this.router.navigate(["/userLogin"])
                }
                return throwError(() => error);
            })
        )
    }

    CancelingOrders(data : any):Observable<any>{
        const email = this.authserviceFile.getUserEmail() || "";
        const param = new HttpParams().set("email",email)

        return this.http.delete(`${this.baseUrl}/DeletingtrakingOrders`,{
            params : param,
            body : data, 
            withCredentials : true
        }).pipe(
            catchError((error : HttpErrorResponse) =>{
                if(error.status === 401 || error.status === 422){
                    this.authserviceFile.userlogout();
                    this.router.navigate(["/userLogin"])
                }
                return throwError(() => error);
            })
        )
    }
}
