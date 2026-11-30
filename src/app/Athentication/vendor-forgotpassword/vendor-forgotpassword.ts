import { Component } from '@angular/core';
import { Vendorforgotpassword } from '../../vendoreProductServices/vendoreForgotservice/vendorforgotpassword';
import { Router } from "@angular/router";

@Component({
  selector: 'app-vendor-forgotpassword',
  standalone: false,
  styleUrl: './vendor-forgotpassword.css',
  templateUrl: './vendor-forgotpassword.html',
})
export class VendorForgotpassword {
  step = 1;
  email = '';
  code = '';
  newPassword = '';

  constructor(private forgotapis: Vendorforgotpassword, private router : Router) { }

  forgotpasswordOne(email: string): void {
    localStorage.setItem("email", email);
    this.step = 2;
    this.forgotapis.sendEmailforgotPassword(email).subscribe({
      next: ((response) => {
        console.log("response :", response);
      }),
      error: ((error) => {
        console.log("error :", error);
      })
    })
  }

  secondsetverificaton(otp: string): void {
    const trimmed = otp.trim();
    if (!trimmed) {
      return;
    }
    this.step = 3;

    this.forgotapis.otpsendforgotPassword(trimmed).subscribe({
    next: ((response) => {
      console.log("response : ", response);
    }),
    error: ((error) => {
      console.log("error :", error);
    })
  })
  }

laststepverification(newpassword : string) : void {
  this.forgotapis.resetforgotPassword(newpassword).subscribe({
    next: ((response) => {
      console.log("response : ", response);
      this.router.navigate(["/vendorLogin"]);
    }),
    error: ((error) => {
      console.log("error : ", error);
    })
  })
}
}
