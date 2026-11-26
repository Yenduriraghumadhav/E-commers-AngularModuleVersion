import { Component, NgModule } from '@angular/core';
import { AthenticationServices } from "../../services/athentication.services";
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-athentication',
  standalone: false,
  styleUrl: './user-athentication.css',
  templateUrl: './user-athentication.html',
})
export class UserAthentication {
  email = "";
  password = "";
  errorMessage = "";
  loading = false;

  constructor(
    private router: Router,
    private athenticationapi: AthenticationServices,
  ) { }

  loginUp(): void {
    this.loading = true
    this.errorMessage = "";

    this.athenticationapi.userLogin({ email: this.email, password: this.password }).subscribe({
      next: (res) => {
        this.loading = false;
        console.log("login successfully", res);
        this.router.navigate(["/productsPage"])
      }, error: (err) => {
        this.loading = false;
        if (err.status === 0) {
          this.errorMessage = 'Cannot connect to server.';
        } else if (typeof err.error?.detail === 'string') {
          this.errorMessage = err.error.detail;
        } else if (Array.isArray(err.error?.detail)) {
          this.errorMessage = err.error.detail[0]?.msg || 'Invalid input.';
        } else {
          this.errorMessage = 'Something went wrong. Please try again.';
        }
      }
    })
  }

  forgotPassword() : void{
    this.router.navigate(["/userForgotpassword"]);
  }

  registerhasuser() : void{
    this.router.navigate(["/userSignup"]);
  }

}
