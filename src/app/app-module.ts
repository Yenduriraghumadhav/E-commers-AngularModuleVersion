import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { TotalProductPage } from './products/total-product-page/total-product-page';
import { AddToCartPage } from './products/add-to-cart-page/add-to-cart-page';
import { UserAthentication } from './Athentication/user-athentication/user-athentication';
import { VendoreAthentication } from './Athentication/vendore-athentication/vendore-athentication';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
  HTTP_INTERCEPTORS,
  provideHttpClient,
  withInterceptorsFromDi,
  withFetch,
} from '@angular/common/http';
import { AuthInterceptor } from './interceptors/auth-interceptor';
import { VendoreproductList } from './Vendoreproducts/vendoreAddingproduct-list/vendoreproduct-list';
import { VendoreProfile } from './Vendoreproducts/vendore-profile/vendore-profile';
import { WishListPage } from './products/wish-list-page/wish-list-page';
import { Userprofile } from './products/userprofile/userprofile';
import { OrderTracking } from './products/order-tracking/order-tracking';
import { UserNavbar } from './products/user-navbar/user-navbar';
import { CommonModule } from '@angular/common';
import { VendoreMultipuleAddingProducts } from './Vendoreproducts/vendore-multipule-adding-products/vendore-multipule-adding-products';
import { VendoreNavbar } from './Vendoreproducts/vendore-navbar/vendore-navbar';
import { VendoreDashboard } from './Vendoreproducts/vendore-dashboard/vendore-dashboard';
import { UserSignUp } from './Athentication/user-sign-up/user-sign-up';
import { VendorSignUp } from './Athentication/vendor-sign-up/vendor-sign-up';
import { UserForgotpassword } from './Athentication/user-forgotpassword/user-forgotpassword';
import { VendorForgotpassword } from './Athentication/vendor-forgotpassword/vendor-forgotpassword';

@NgModule({
  declarations: [
    App,
    TotalProductPage,
    AddToCartPage,
    UserAthentication,
    VendoreAthentication,
    VendoreproductList,
    VendoreProfile,
    WishListPage,
    Userprofile,
    OrderTracking,
    UserNavbar,
    VendoreMultipuleAddingProducts,
    VendoreNavbar,
    VendoreDashboard,
    UserSignUp,
    VendorSignUp,
    UserForgotpassword,
    VendorForgotpassword,
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule, ReactiveFormsModule, CommonModule],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(),
    provideHttpClient(withInterceptorsFromDi(), withFetch()),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true,
    },
  ],
  bootstrap: [App],
})
export class AppModule {}
