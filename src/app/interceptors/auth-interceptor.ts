import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpErrorResponse } from '@angular/common/http';
import { catchError, EMPTY, Observable, throwError } from 'rxjs';
import { AthenticationServices } from '../services/athentication.services';
import { Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(
    @Inject(PLATFORM_ID) private platformId : Object,
    private authservic: AthenticationServices,
    private routes: Router
  ) { }

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    if(!isPlatformBrowser(this.platformId)){
      return EMPTY;
    }

    const jwtTokenHandiler = request.clone({
      withCredentials: true
    });

    return next.handle(jwtTokenHandiler).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('INTERCEPTOR CAUGHT ERROR -> URL:', request.url, 'Status:', error.status, 'Message:', error.error);
        const isVendorPasswordResetRequest =
          request.url.includes('/vendoreForgotPassword') ||
          request.url.includes('/vendorOtp') ||
          request.url.includes('/vendorResetPassword');

        if ((error.status === 401 || error.status === 422) && !isVendorPasswordResetRequest) {
          console.trace('REDIRECTING TO /userLogin FROM INTERCEPTOR');
          const role = localStorage.getItem("role");
          if (role === "user") {
            this.authservic.userlogout();
            localStorage.removeItem("role");
            localStorage.removeItem("userEmail");
            this.routes.navigate(["/userLogin"]);
          }else{
            this.authservic.vendoreLogout();
            localStorage.removeItem("role");
            localStorage.removeItem("vendoEmail")
            this.routes.navigate(["/vendorLogin"]);
          }
        }
        return throwError(() => error);
      })
    );
  }
}
