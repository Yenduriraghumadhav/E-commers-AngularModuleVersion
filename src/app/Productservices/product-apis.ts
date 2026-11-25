import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Injectable, Service } from '@angular/core';
import { Router } from '@angular/router';
import { AthenticationServices } from '../services/athentication.services';
import { catchError, throwError } from 'rxjs';


@Injectable({
    providedIn:"root"
})
export class ProductApis {
    private producturi = "http://localhost:8000"

    constructor(
        private router : Router,
        private http : HttpClient,
        private athenticationfileimport : AthenticationServices
    ){}

    gettingProducts(){
        const email = this.athenticationfileimport.getUserEmail() || "";
        const params = new HttpParams().set("userEmail",email);
        return this.http.get(`${this.producturi}/TProductsDL`,{
            params : params,
            withCredentials : true
        }).pipe(
            catchError((error : HttpErrorResponse) =>{
                if(error.status === 401 || error.status === 422){
                    this.athenticationfileimport.userlogout();
                    this.router.navigate(["/userLogin"])
                    this.athenticationfileimport.clearnlocalstorage();
                }
                return throwError(() => error)
            })
        )
    }


}
