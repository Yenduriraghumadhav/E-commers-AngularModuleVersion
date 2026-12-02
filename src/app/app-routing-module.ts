import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserAthentication } from './Athentication/user-athentication/user-athentication';
import { VendoreAthentication } from './Athentication/vendore-athentication/vendore-athentication';
import { TotalProductPage } from './userproductComponent/total-product-page/total-product-page';
import { AddToCartPage } from './userproductComponent/add-to-cart-page/add-to-cart-page';
import { VendoreproductList } from './VendoreproductsComponents/vendoreAddingproduct-list/vendoreproduct-list';
import { VendoreProfile } from './VendoreproductsComponents/vendore-profile/vendore-profile';
import { AuthGuard } from './guards/auth-guard';
import { WishListPage } from './userproductComponent/wish-list-page/wish-list-page';
import { Userprofile } from './userproductComponent/userprofile/userprofile';
import { OrderTracking } from './userproductComponent/order-tracking/order-tracking';
import { VendoreMultipuleAddingProducts } from './VendoreproductsComponents/vendore-multipule-adding-products/vendore-multipule-adding-products';
import { VendoreDashboard } from './VendoreproductsComponents/vendore-dashboard/vendore-dashboard';
import { UserSignUp } from './Athentication/user-sign-up/user-sign-up';
import { UserForgotpassword } from './Athentication/user-forgotpassword/user-forgotpassword';
import { VendorForgotpassword } from './Athentication/vendor-forgotpassword/vendor-forgotpassword';
import { VendorSignUp } from './Athentication/vendor-sign-up/vendor-sign-up';
import { VendorBussinesDetails } from './VendoreproductsComponents/vendor-bussines-details/vendor-bussines-details';
import { ErrorHandlingComponent } from './error-handling-component/error-handling-component';
// import { VendoreNavbar } from './Vendoreproducts/vendore-navbar/vendore-navbar';
// import { UserNavbar } from './products/user-navbar/user-navbar';

const routes: Routes = [

  //-----------------------------------total view pages------------------------------------------------:  

  { path: "userLogin", component: UserAthentication },
  { path: "vendorLogin", component: VendoreAthentication },
  { path: "userSignup", component: UserSignUp },
  { path : "vendoSignup", component : VendorSignUp},
  { path : "userForgotpassword", component : UserForgotpassword},
  { path : "vendorForgotpassword", component : VendorForgotpassword},
  { path : "errorHandler", component : ErrorHandlingComponent},

  // ------------------------------------user pages-----------------------------------------------------: 

  {
    path: "productsPage",
    component: TotalProductPage,
    canActivate: [AuthGuard],
    data: { role: "user" }
  },

  {
    path: "addToCart",
    component: AddToCartPage,
    canActivate: [AuthGuard],
    data: { role: "user" }
  },

  {
    path: "wishList",
    component: WishListPage,
    canActivate: [AuthGuard],
    data: { role: "user" }
  },

  {
    path: "userProfile",
    component: Userprofile,
    canActivate: [AuthGuard],
    data: { role: "user" }
  },

  {
    path: "orderTraking",
    component: OrderTracking,
    canActivate: [AuthGuard],
    data: { role: "user" }
  },

  // {
  //   path : "navbar",
  //   component : UserNavbar,
  //   canActivate : [AuthGuard],
  //   data  :{role : "user"}
  // },

  // --------------------------------------vendore pages---------------------------------------------------: 

  {
    path: "dashboard",
    component: VendoreDashboard,
    canActivate: [AuthGuard],
    data: { role: "vendor" }
  },

  {
    path: "singleProduct",
    component: VendoreproductList,
    canActivate: [AuthGuard],
    data: { role: "vendor" }
  },

  {
    path: "vendorProfile",
    component: VendoreProfile,
    canActivate: [AuthGuard],
    data: { role: "vendor" }
  },

  {
    path: "MultiProductadding",
    component: VendoreMultipuleAddingProducts,
    canActivate: [AuthGuard],
    data: { role: "vendor" }
  },

  {
    path : "bussines_feilds",
    component : VendorBussinesDetails,
    canActivate : [AuthGuard],
    data : { role : "vendor"}
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
