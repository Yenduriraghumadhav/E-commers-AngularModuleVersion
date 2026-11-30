import { Component } from '@angular/core';
import { VendorsignupAPIS } from '../../vendoreProductServices/vendorSignupservice/vendorsignup-apis';
import { Router } from '@angular/router';
import { NgForm } from '@angular/forms';

export interface vendorRegisterpayload {
  vendore_name: string;
  vendore_email: string;
  vendore_mobileNumber: string;
  vendore_country: string;
  vendore_address: string;
  vendore_pincode: string;
  vendore_password: string;
  vendore_Renter_Password: string;
}

@Component({
  selector: 'app-vendor-sign-up',
  standalone: false,
  styleUrl: './vendor-sign-up.css',
  templateUrl: './vendor-sign-up.html',
})
export class VendorSignUp {
  vendorForm: vendorRegisterpayload = {
    vendore_name: '',
    vendore_email: '',
    vendore_mobileNumber: '',
    vendore_country: '',
    vendore_address: '',
    vendore_pincode: '',
    vendore_password: '',
    vendore_Renter_Password: ''
  }

  submitting = false;
  errorMessage = '';
  successMessage = '';

  constructor(private signinapis : VendorsignupAPIS, private router : Router){}

  get passwordsMismatch(): boolean {
    return (
      Boolean(this.vendorForm.vendore_password) &&
      Boolean(this.vendorForm.vendore_Renter_Password) &&
      this.vendorForm.vendore_password !== this.vendorForm.vendore_Renter_Password
    );
  }

  onSubmit(form : NgForm) : void{
    this.errorMessage = '';
    this.successMessage = '';

    if(form.invalid || this.passwordsMismatch){
      form.control.markAllAsTouched();
      return;
    }

    this.submitting = true;
    const payload : vendorRegisterpayload = {...this.vendorForm};
    
    this.signinapis.create_Vendor(payload).subscribe({
      next : ((response : any) => {
        console.log("response : ",response);
        this.submitting = false;
        this.successMessage = response;
        this.router.navigate(['/vendorLogin']);
      }),
      error : ((error) => {
        console.log("error : ",error);
        this.submitting = false;
        this.errorMessage = error;
      })
    })
  }
}
