import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { HttpClient, HttpErrorResponse, HttpParams } from "@angular/common/http";
import { catchError, throwError } from "rxjs";


@Injectable({
    providedIn : "root"
})

export class Vendorforgotpassword {
    private baseUrl = "http://localhost:8000";
    
    constructor(private http : HttpClient, private router : Router){}

    sendEmailforgotPassword(email : string){
        const trimedemail = email.trim();
        const body = {"email" : trimedemail}

       return this.http.post(`${this.baseUrl}/vendoreForgotPassword`,body).pipe(
            catchError((error : HttpErrorResponse) => {
                if(error.status === 401 || error.status === 422){
                    this.router.navigate(["/vendorLogin"]);
                }
                return throwError(() => error);
            })
        )
    }

    otpsendforgotPassword(opt : string){
        const otps = opt.trim();
        const email = localStorage.getItem("email") || "";
        const body = {
            email : email,
            otp : otps
        }
        const options  = {
            withCredentials : true
        }
        
        return this.http.post(`${this.baseUrl}/vendorOtp`,body,options).pipe(
            catchError((error : HttpErrorResponse) => {
                if(error.status === 401 || error.status === 422){
                    this.router.navigate(["/vendorLogin"]);
                }
                return throwError(() => error);
            })
        )
    }

    resetforgotPassword(newpassword : string){
        const email = localStorage.getItem("email") || "";
        const body = {
            email : email,
            new_password : newpassword
        }   
        return this.http.post(`${this.baseUrl}/vendorResetPassword`,body,{withCredentials : true}).pipe(
            catchError((error : HttpErrorResponse) => {
                if(error.status === 401 || error.status === 422){
                    this.router.navigate(['/vendorLogin']);
                }
                return throwError(() => error);
            })
        )
    }
}
