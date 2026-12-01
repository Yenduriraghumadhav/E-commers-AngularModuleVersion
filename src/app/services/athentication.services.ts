import { isPlatformBrowser } from "@angular/common";
import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import { Inject, Injectable, PLATFORM_ID } from "@angular/core";
import { Router } from "@angular/router";
import { BehaviorSubject, catchError, finalize, map, Observable, tap, throwError } from "rxjs";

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

export type UserRole = "user" | "vendor";

@Injectable({
    providedIn: "root"
})
export class AthenticationServices {

    private baseUrl = "http://localhost:8000";

    private roleSubject = new BehaviorSubject<UserRole | null>(null);

    role$ = this.roleSubject.asObservable();
    isLoggedIn$ = this.role$.pipe(map(role => role !== null));

    constructor(
        private routers: Router,
        private http: HttpClient,
        @Inject(PLATFORM_ID) private platformId: Object
    ) {
        if (this.browserSide()) {
            this.roleSubject.next(this.readStoredRole());
        }
    }


    private browserSide(): boolean {
        return isPlatformBrowser(this.platformId);
    }

    private readStoredRole(): UserRole | null {
        const saved = localStorage.getItem("role")?.toLowerCase();
        return saved === "user" || saved === "vendor" ? saved : null;
    }

    

    userLogin(credentials: LoginRequest): Observable<loginResponse> {
        return this.http.post<loginResponse>(`${this.baseUrl}/usersLogin`, credentials, { withCredentials: true }).pipe(
            tap((response) => {

                const userRole = response.role?.toLowerCase();
                if (userRole === "user") {
                    if (this.browserSide()) {
                        localStorage.setItem("role", userRole);
                    }
                }

                if (this.browserSide() && response.userEmail) {
                    localStorage.setItem("userEmail", response.userEmail);
                }

                this.roleSubject.next(userRole === "user" ? "user" : null);
            }),
            catchError((error: HttpErrorResponse) => {
                if (error.status === 401 || error.status === 422) {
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
                this.roleSubject.next(null);
                window.location.reload();
                this.routers.navigate(["/userLogin"]);
            }),
            catchError((error: HttpErrorResponse) => {
                if (error.status === 401 || error.status === 422) {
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
                console.log("response : ", response);
                const vendorRole = response.role?.toLowerCase();
                if (vendorRole === "vendor") {
                    if (this.browserSide()) {
                        localStorage.setItem("role", vendorRole);
                    }
                }

                if (this.browserSide() && response.vendore_email) {
                    localStorage.setItem("vendoEmail", response.vendore_email);
                }

                if (this.browserSide() && response.seller_id) {
                    localStorage.setItem("sellerId", response.seller_id);
                }
                this.roleSubject.next(vendorRole === "vendor" ? "vendor" : null);
            }),
            catchError((error: HttpErrorResponse) => {
                if (error.status === 401 || error.status === 422) {
                    this.routers.navigate(["/vendorLogin"])
                    this.vendorelocalstorage();
                }
                return throwError(() => error);
            })
        )
    }

    vendoreLogout(): Observable<any> {
        return this.http.post(`${this.baseUrl}/vendorelogout`,null,{withCredentials : true}).pipe(
            finalize(() => {
                this.vendorelocalstorage();
                this.roleSubject.next(null);
                window.location.reload();
                this.routers.navigate(['/vendoLogin']);

            }),
            catchError((error: HttpErrorResponse) => {
                if (error.status === 401 || error.status === 422) {
                    this.routers.navigate(["/vendorLogin"])
                    this.vendorelocalstorage();
                }
                return throwError(() => error)
            })
        )
    }

    clearnlocalstorage(): void {
        if (this.browserSide()) {
            localStorage.removeItem('userEmail');
            localStorage.removeItem('role');
        }
    }

    vendorelocalstorage(): void {
        if (this.browserSide()) {
            localStorage.removeItem('vendoEmail');
            localStorage.removeItem('role');
            localStorage.removeItem('sellerId');
        }
    }

    getRole(): string | null {
        if (!this.browserSide()) {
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
