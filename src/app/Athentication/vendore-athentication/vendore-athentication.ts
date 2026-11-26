import { Component } from '@angular/core';
import { AthenticationServices } from '../../services/athentication.services';
import { Router } from '@angular/router';

@Component({
  selector: 'app-vendore-athentication',
  standalone: false,
  styleUrl: './vendore-athentication.css',
  templateUrl: './vendore-athentication.html',
})
export class VendoreAthentication {
  email = "";
  password = "";
  errorMessage = "";
  loading = false;

  constructor(
    private authservice : AthenticationServices,
    private routes : Router
  ){}

  loginUp(): void {
    this.loading = true
    this.errorMessage = "";

    this.authservice.vendoreLogin({ email: this.email, password: this.password }).subscribe({
      next: (res) => {
        this.loading = false;
        console.log("login successfully", res);
        this.routes.navigate(["/singleProduct"])
      }, error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.detail || 'Login failed';
      }
    })
  }

  vendorForgot(): void{
    this.routes.navigate(["/vendorForgotpassword"]);
  }

  registerhasvendor(): void{
    this.routes.navigate(["/vendoSignup"]);
  }
}
