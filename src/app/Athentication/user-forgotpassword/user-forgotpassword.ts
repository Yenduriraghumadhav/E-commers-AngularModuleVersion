import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Userforgotapis } from '../../Productservices/userForgotpasswordservice/userforgotapis';

@Component({
  selector: 'app-user-forgotpassword',
  standalone: false,
  styleUrl: './user-forgotpassword.css',
  templateUrl: './user-forgotpassword.html',
})
export class UserForgotpassword {
  step = 1;
  email = '';
  code = '';
  newPassword = '';

  constructor(private forgotpasswordapis: Userforgotapis, private router: Router) { }

  sendingEmail(email: string): void {
    const trimEmail = email.trim();
    localStorage.setItem("userEmail", email);
    this.step = 2;
    this.forgotpasswordapis.emailverificationstep(trimEmail).subscribe({
      next: ((response: any) => {
        console.log("response : ", response);
      }),
      error: ((error) => {
        console.log("error : ", error);
      })
    })
  }

  otpVerification(otp : string) : void{
    this.step = 3;
    this.forgotpasswordapis.otpsendingstep(otp).subscribe({
      next : ((response : any) => {
        console.log("response : ",response);
      }),
      error : ((error) => {
        console.log("error : ",error);
      })
    })
  }

  settingNewpassword(newpassword : string) : void{
    this.forgotpasswordapis.resetPassword(newpassword).subscribe({
      next : ((response : any) => {
        console.log("response : ",response);
        this.router.navigate(["/userLogin"]);
      }),
      error : ((error) => {
        console.log("error : ",error);
      })
    })
  }
}
