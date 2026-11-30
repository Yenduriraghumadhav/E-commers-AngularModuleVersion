import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { UserDetailApis } from '../../Productservices/Userservices/user-detail-apis';
import { AthenticationServices } from '../../services/athentication.services';

@Component({
  selector: 'app-userprofile',
  standalone: false,
  styleUrl: './userprofile.css',
  templateUrl: './userprofile.html',
})
export class Userprofile implements OnInit{
  lazyloading : boolean = true;
  errorMessage : string = "";
  userPersonalData : any = [];

  constructor(private userDetailAPis : UserDetailApis , private changeDetections : ChangeDetectorRef, private authenticationFile : AthenticationServices){}

  ngOnInit(): void {
    this.userGettingDetails();
  }

  userGettingDetails():void{
    this.lazyloading = false;

    this.userDetailAPis.gettingUserDetails().subscribe({
      next : ((response : any) =>{
        this.userPersonalData = response?.details || "";
        // console.log("userDetails : ",this.userPersonalData);
        this.changeDetections.detectChanges();
        this.lazyloading = false
      }
    ),
      error : ((error) =>{
        this.errorMessage = error;
        // console.log("error : ",error);
        this.lazyloading = false;
      })
    })
  }

  signOut():void{
    this.authenticationFile.userlogout().subscribe({
      next : ((response) =>{
        console.log("response : ",response);
      }),
      error : ((error) =>{
        console.log("error :",error);
      })
    })
  }
}
