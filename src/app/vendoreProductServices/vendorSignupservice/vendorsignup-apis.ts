import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { catchError, Observable, throwError } from "rxjs";

@Injectable({
    providedIn : "root"
})
export class VendorsignupAPIS {
    private baseurl = "http://localhost:8000";

    constructor(private http : HttpClient, private router : Router){}

    create_Vendor(vendorData : any): Observable<any>{
        return this.http.post(`${this.baseurl}/vendor_details`,vendorData).pipe(
            catchError((error : HttpErrorResponse) => {
                if(error.status === 401 || error.status === 422){
                    this.router.navigate(['']);
                }
               return throwError(() => error);
            })
        )
    }


}
