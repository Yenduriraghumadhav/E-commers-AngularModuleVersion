import { Component } from '@angular/core';
import { AthenticationServices } from '../../services/athentication.services';
import { UserDetailApis } from '../../Productservices/Userservices/user-detail-apis';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { validate } from '@angular/forms/signals';
import { Router } from '@angular/router';

export interface UserFormModel {
  first_name: FormControl<string>;
  last_name: FormControl<string>;
  userEmail: FormControl<string>;
  phone_number: FormControl<string>;
  Gender: FormControl<string>;
  address: FormControl<string>;
  pincode: FormControl<string>;
  password: FormControl<string>;
  Renter_Password: FormControl<string>;
  country : FormControl<string>;
}

@Component({
  selector: 'app-user-sign-up',
  standalone: false,
  styleUrl: './user-sign-up.css',
  templateUrl: './user-sign-up.html',
})
export class UserSignUp {
  genders: string[] = ['Female', 'Male', 'Non-binary'];
  showActionBox = false;
  userInputvalue = '';

  userForm: FormGroup<UserFormModel> = new FormGroup<UserFormModel>({
    first_name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    last_name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    userEmail: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    phone_number: new FormControl('', { nonNullable: true, validators : [Validators.required]}),
    Gender: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    address: new FormControl('', { nonNullable: true, validators : [Validators.required] }),
    pincode: new FormControl('', { nonNullable: true, validators : [Validators.required] }),
    country : new FormControl("",{nonNullable : true, validators : [Validators.required]}),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(8)]
    }),
    Renter_Password: new FormControl("", {
      nonNullable: true,
      validators: [Validators.required]
    }),
  });


  constructor(private userDetailsFiles: UserDetailApis, private authfile: AthenticationServices, private router : Router) { }



  onSubmit(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }
    // console.log('Form Value:', this.userForm.getRawValue());
    const formData = this.userForm.getRawValue();

    // console.log("formdta : ", formData);

    this.userDetailsFiles.sendOtp(formData).subscribe({
      next: ((response) => {
        console.log("response : ", response);
      }),
      error: ((error) => {
        console.log("error : ", error);
      })
    })
    
    this.showActionBox = true;
  }
  
  onConfirmAction(): void {
    const formData = this.userForm.getRawValue();
    const otp = this.userInputvalue.trim();
    const payload = {
      ...formData,
      otp
    }

    this.userDetailsFiles.verifyAndRegister(payload).subscribe({
      next : ((response) => {
        console.log("response :",response);
        this.router.navigate(["/userLogin"]);
      }),
      error : ((error) => {
        console.log("error :",error);
      })
    })
  }

  onReset(): void {
    this.userForm.reset();
  }
}
