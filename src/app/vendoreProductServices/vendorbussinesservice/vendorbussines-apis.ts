import { HttpClient, HttpErrorResponse} from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { catchError, throwError } from "rxjs";
import { AthenticationServices } from "../../services/athentication.services";


@Injectable({
    providedIn : "root"
})
export class VendorbussinesAPIS {
    private baseUrl = "http://localhost:8000";

    constructor(private router : Router, private http : HttpClient, private authFile : AthenticationServices){}

    bussinesDetails(details : any){
        const vendorDetails = details;
        const email = this.authFile.getUserEmail() || '';
        const payload = {
            vendore_email : email,
            details : {
                ...vendorDetails
            }
        }

        return this.http.post(`${this.baseUrl}/bussines_details`,payload,{withCredentials : true}).pipe(
            catchError((error : HttpErrorResponse) => {
                if(error.status === 401 || error.status === 422){
                    this.authFile.vendoreLogout();
                    this.router.navigate(['/vendorLogin']);
                }
                return throwError(() => error);
            })
        )
    }
}
