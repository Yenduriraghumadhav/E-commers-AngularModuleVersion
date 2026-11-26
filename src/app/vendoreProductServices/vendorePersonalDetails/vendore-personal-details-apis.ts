import { HttpClient, HttpErrorResponse, HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { AthenticationServices } from "../../services/athentication.services";
import { catchError, Observable, throwError } from "rxjs";


@Injectable({
    providedIn : "root"
})
export class VendorePersonalDetailsApis {
    private baseUrl = "http://localhost:8000";

    constructor(private http : HttpClient, private router : Router, private authFile : AthenticationServices){}

    vendorePersonalDetails():Observable<any>{
        const email = this.authFile.getUserEmail() || "";
        const param = new HttpParams().set("email",email);

        return this.http.get(`${this.baseUrl}/vendorePersonalDetails`, {params : param, withCredentials : true}).pipe(
            catchError((error : HttpErrorResponse) => {
                if(error.status === 401 || error.status === 422){
                    this.authFile.vendoreLogout();
                    this.router.navigate(["/vendorLogin"]);

                }
                return throwError(() => error);
            })
        )
    }
}
