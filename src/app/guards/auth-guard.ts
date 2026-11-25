import { Inject, inject, Injectable, PLATFORM_ID } from "@angular/core";
import {
  ActivatedRouteSnapshot,
  CanActivate,
  Router,
} from '@angular/router';
import { isPlatformBrowser } from "@angular/common";
import { AthenticationServices } from '../services/athentication.services';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {

  constructor(
    private authservice : AthenticationServices,
    private routes : Router,
     @Inject(PLATFORM_ID) private platformId: Object
  ){}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    console.log('AuthGuard running. isBrowser:', isPlatformBrowser(this.platformId));

    if (!isPlatformBrowser(this.platformId)) {
      return true;
    }

    const email = this.authservice.getUserEmail();
    const Role = this.authservice.getRole();

    console.log('AuthGuard values -> email:', email, 'Role:', Role);

    if(!email && !Role){
      console.trace('REDIRECTING TO /userLogin FROM AuthGuard');
      this.routes.navigate(["/userLogin"]);
      return false;
    }

    const expectedRole: string | undefined = route.data['role'];
    console.log("AuthGuard : ",expectedRole);

    if (expectedRole && Role?.toLocaleLowerCase() === expectedRole.toLocaleLowerCase()){
      if (Role?.toLocaleLowerCase() === "vendor"){
        console.log("AuthGard Role Navigation:",Role)
        // this.routes.navigate(["/vendoreProducts"]);
      }else{
        console.log("AuthGard Role Navigation:",Role)
        // this.routes.navigate(["/productsPage"]);
      }
    }
    return true;
  }
}
