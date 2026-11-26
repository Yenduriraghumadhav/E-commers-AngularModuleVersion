import { Injectable } from "@angular/core";
import { AthenticationServices } from "../../services/athentication.services";
import { Router } from "@angular/router";
import { catchError, Observable, throwError } from "rxjs";
import { HttpClient, HttpErrorResponse, HttpParams } from "@angular/common/http";

// export class UserDetails {
//     first_name: string = '';
//     last_name: string = '';
//     phone_number: string = '';
//     address: string = '';
//     pincode: string = '';
//     userEmail: string = '';
//     password: string = '';
//     country: string = 'IN';
//     Renter_Password: string = '';
//     Gender: string = '';
//     step?: 'send_otp' | 'verify_otp';
//     otp?: string;
// }

@Injectable({
    providedIn: "root"
})

export class UserDetailApis {
    private baseUrl = "http://localhost:8000";

    constructor(
        private authserviceFile: AthenticationServices,
        private router: Router,
        private http: HttpClient
    ) { }

    gettingUserDetails(): Observable<any> {
        const email = this.authserviceFile.getUserEmail() || "";
        const param = new HttpParams().set("userEmail", email);

        return this.http.get<any>(`${this.baseUrl}/usersDetails`, { params: param, withCredentials: true }).pipe(
            catchError((error: HttpErrorResponse) => {
                if (error.status === 401 || error.status === 422) {
                    this.authserviceFile.userlogout();
                    this.router.navigate(["/userLogin"])
                }
                return throwError(() => error);
            })
        )
    }

    sendOtp(userDetails : any): Observable<any> {
        const payload = {
            ...userDetails,
            step: 'send_otp'
        };
        return this.http.post(`${this.baseUrl}/usersDetails`, payload).pipe(
            catchError((error : HttpErrorResponse) => {
                if(error.status === 401 || error.status === 422){
                    this.authserviceFile.userlogout();
                    this.router.navigate(["/userEmail"])
                }
                return throwError(() => error);
            })
        )
    }

    verifyAndRegister(userDetails : any): Observable<any> {
        const payload= {
            ...userDetails,
            step: 'verify_otp'
        };
        return this.http.post(`${this.baseUrl}/usersDetails`, payload, {
            withCredentials: true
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
