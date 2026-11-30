import { Injectable } from "@angular/core";
import { AthenticationServices } from "../../services/athentication.services";
import { Router } from "@angular/router";
import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import { catchError, throwError } from "rxjs";


@Injectable({
    providedIn : "root"
})
export class Userforgotapis {
    private baseurl = "http://localhost:8000";

    constructor(private router : Router, private http : HttpClient){}

    emailverificationstep(email : string){
        const verify = email.trim();
        const body = {"email" : verify};

        return this.http.post(`${this.baseurl}/verifycation`,body).pipe(
            catchError((error : HttpErrorResponse) => {
                if(error.status === 401 || error.status === 422){
                    this.router.navigate(["/userLogin"]);
                }
                return throwError(() => error);
            })
        )
    }

    otpsendingstep(otp : string){
        const clearnotps = otp.trim();
        const email = localStorage.getItem("userEmail");
        const body = {
            email : email,
            otp : clearnotps
        }

        return this.http.post(`${this.baseurl}/usersForgotPassword`,body,{withCredentials : true}).pipe(
            catchError((error : HttpErrorResponse) => {
                if(error.status === 401 || error.status === 422){
                    this.router.navigate(['/userLogin']);
                }
                return throwError(() => error);
            })
        )
    }

    resetPassword(newpassword : string){
        const clearnpassword = newpassword.trim();
        const email = localStorage.getItem("userEmail");
        const body = {
            email : email,
            new_password : clearnpassword
        }

        return this.http.post(`${this.baseurl}/resetPassword`,body,{withCredentials : true}).pipe(
            catchError((error : HttpErrorResponse) => {
                if(error.status === 401 || error.status === 422){
                    this.router.navigate(["/userLogin"]);
                }
                return throwError(() => error);
            })
        )
    }

}
