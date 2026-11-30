import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { VendorbussinesAPIS } from '../../vendoreProductServices/vendorbussinesservice/vendorbussines-apis';

export interface BussinesDetailspayload {
  Business_Email: string;
  Business_Phone: string;
  Business_Address: string;
  GST_Number: string;
  PAN_Number: string;
  Bank_name: string;
  Bank_ifsc: string;
  Bank_pincode: string;
}

@Component({
  selector: 'app-vendor-bussines-details',
  standalone: false,
  styleUrl: './vendor-bussines-details.css',
  templateUrl: './vendor-bussines-details.html',
})
export class VendorBussinesDetails {

  vendorBussines: BussinesDetailspayload = {
  Business_Email: '',
    Business_Phone: '',
    Business_Address: '',
    GST_Number: '',
    PAN_Number: '',
    Bank_name: '',
    Bank_ifsc: '',
    Bank_pincode: '',
  };
  submitting = false;
  errorMessage = '';
  successMessage = '';

  constructor(private vendorbussinesApi: VendorbussinesAPIS) { }

  onSubmit(forms: NgForm): void {
    this.errorMessage = '';
    this.successMessage = '';
    this.submitting = true

    if (forms.invalid) {
      forms.control.markAllAsTouched();
      return;
    }
    const details: BussinesDetailspayload = {
      ...this.vendorBussines,
      GST_Number: this.vendorBussines.GST_Number.trim().toUpperCase(),
      PAN_Number: this.vendorBussines.PAN_Number.trim().toUpperCase(),
      Bank_ifsc: this.vendorBussines.Bank_ifsc.trim().toUpperCase()
    };

    this.vendorbussinesApi.bussinesDetails(details).subscribe({
      next : ((response : any) => {
        this.successMessage = response;
        this.submitting = false;
        console.log("success : ",this.successMessage);
      }),
      error : ((error) => {
        this.errorMessage = error;
        this.submitting = false
        console.log("error : ",this.errorMessage);
      })
    })
  }
}
