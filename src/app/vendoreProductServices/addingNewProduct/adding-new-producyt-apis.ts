import { HttpClient, HttpErrorResponse, HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { catchError, Observable, throwError } from "rxjs";
import { AthenticationServices } from "../../services/athentication.services";



@Injectable({
    providedIn: "root"
})
export class AddingNewProducytApis {
    private baseUrl = "http://localhost:8000";

    constructor(private router: Router, private http: HttpClient, private auth: AthenticationServices) { }

    addingSingleProduct(products: any): Observable<any> {
        const vendoreemail = this.auth.getUserEmail() || "";
        const param = new HttpParams().set("email", vendoreemail);

        return this.http.post<any>(`${this.baseUrl}/vendore_products`, products, { params: param, withCredentials: true }).pipe(
            catchError((error: HttpErrorResponse) => {
                if (error.status === 401 || error.status === 422) {
                    this.auth.vendoreLogout();
                    this.router.navigate(["/vendorLogin"]);
                }
                return throwError(() => error);
            })
        )
    }

    gettingTemplate(): Observable<any> {
        return this.http.get(`${this.baseUrl}/download_vendore_productsExcel_template`, { responseType: 'blob', withCredentials: true }).pipe(
            catchError((error: HttpErrorResponse) => {
                if (error.status === 401 || error.status === 422) {
                    this.auth.vendoreLogout();
                    this.router.navigate(["vendorLogin"]);
                }
                return throwError(() => error);
            })
        )
    }

    multipleProductsAdding(file: File): Observable<any> {
        const email = this.auth.getUserEmail() || "";
        const param = new HttpParams().set("vendorEmail", email);
        const formData = new FormData();
        formData.append("file", file);

        return this.http.post<any>(`${this.baseUrl}/upload_vendore_productsExcel`, formData, { params: param, withCredentials: true }).pipe(
            catchError((error: HttpErrorResponse) => {
                if (error.status === 401 || error.status === 422) {
                    this.auth.vendoreLogout();
                    this.router.navigate(["/vendorLogin"]);
                }
                return throwError(() => error);
            })
        );
    }
}
