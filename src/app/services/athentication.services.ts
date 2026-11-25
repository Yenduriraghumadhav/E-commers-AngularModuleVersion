import { isPlatformBrowser } from "@angular/common";
import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import { Inject, inject, Injectable, PLATFORM_ID } from "@angular/core";
import { Router } from "@angular/router";
import { BehaviorSubject, catchError, finalize, Observable, tap, throwError } from "rxjs";

export interface LoginRequest {
    email: string,
    password: string
}

export interface loginResponse {
    userEmail: string,
    role: string
}

export interface vendoreloginResponse {
    vendore_email: string,
    seller_id: string,
    role: string
}

@Injectable({
    providedIn: "root"
})
export class AthenticationServices {

    private baseUrl = "http://localhost:8000";

    private loggedInSubject = new BehaviorSubject<boolean>(false);
    isLoggedIn$ = this.loggedInSubject.asObservable(); 

    constructor(
        private routers : Router,
        private http: HttpClient,
        @Inject(PLATFORM_ID) private platformId: Object
    ) { }


    private browserSide(): boolean {
        return isPlatformBrowser(this.platformId);
    }

    userLogin(credentials: LoginRequest): Observable<loginResponse> {
        return this.http.post<loginResponse>(`${this.baseUrl}/usersLogin`, credentials, { withCredentials: true }).pipe(
            tap((response) => {

                if (response.role) {
                    localStorage.setItem("role", response.role);
                }

                if (response.userEmail) {
                    localStorage.setItem("userEmail", response.userEmail);
                }
                
                this.loggedInSubject.next(true);
            }),
            catchError((error : HttpErrorResponse) => {
                if(error.status === 401 || error.status === 422){
                    this.routers.navigate(["/userLogin"])
                    this.clearnlocalstorage();
                }
                return throwError(() => error);
            })
        )
    }
    

    userlogout(): Observable<any> {
        return this.http.post(`${this.baseUrl}/Userlogout`, {}, { withCredentials: true }).pipe(
            finalize(() => {
                this.clearnlocalstorage();
                this.loggedInSubject.next(false);
                this.routers.navigate(["/userLogin"]);
            }),
            catchError((error : HttpErrorResponse) =>{
                if(error.status === 401 || error.status === 422){
                    this.routers.navigate(["/userLogin"])
                    this.clearnlocalstorage();
                }
                return throwError(() => error);
            })
        )
    }

    vendoreLogin(frontendDetails: LoginRequest): Observable<vendoreloginResponse> {
        return this.http.post<vendoreloginResponse>(`${this.baseUrl}/vendore_login`, frontendDetails, { withCredentials: true }).pipe(
            tap((response) => {
                console.log("response : ",response);
                if (response.role) {
                    localStorage.setItem("role", response.role);
                }

                if (response.vendore_email) {
                    localStorage.setItem("vendoEmail", response.vendore_email);
                }

                if(response.seller_id){
                    localStorage.setItem("sellerId",response.seller_id);
                }
            }),
            catchError((error : HttpErrorResponse) =>{
                if(error.status === 401 || error.status === 422){
                    this.routers.navigate(["/vendorLogin"])
                    this.clearnlocalstorage();
                }
               return throwError(() => error);
            })
        )
    }

    vendoreLogout(): Observable<any> {
        return this.http.post(`${this.baseUrl}/vendorelogout`, {}, { withCredentials: true }).pipe(
            finalize(() => {
                this.clearnlocalstorage();
            }),
            catchError((error : HttpErrorResponse) =>{
                if(error.status === 401 || error.status === 422){
                    this.routers.navigate(["/vendorLogin"])
                    this.clearnlocalstorage();
                }
                return throwError(() => error)
            })
        )
    }

    clearnlocalstorage(): void {
        if (this.browserSide()) {
            localStorage.removeItem('userEmail');
            localStorage.removeItem('vendoEmail');
            localStorage.removeItem('role');
            localStorage.removeItem('sellerId');
        }
    }

    getRole(): string | null {
        if (!isPlatformBrowser(this.platformId)) {
            return null;
        }
        return localStorage.getItem("role");
    }

    getUserEmail(): string | null {
        if (!isPlatformBrowser(this.platformId)) {
            return null;
        }
        return localStorage.getItem("userEmail") || localStorage.getItem("vendoEmail");
    }

    getsellerId(): string | null {
        if (!isPlatformBrowser(this.platformId)) {
            return null;
        }
        return localStorage.getItem("sellerId");
    }
}
