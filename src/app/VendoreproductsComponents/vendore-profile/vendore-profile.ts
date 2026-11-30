import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { VendorePersonalDetailsApis } from '../../vendoreProductServices/vendorePersonalDetails/vendore-personal-details-apis';
import { AthenticationServices } from '../../services/athentication.services';


@Component({
  selector: 'app-vendore-profile',
  standalone: false,
  styleUrl: './vendore-profile.css',
  templateUrl: './vendore-profile.html',
})
export class VendoreProfile implements OnInit {
  detailsss : any;
  lazyLoading : boolean = true;
  errorMessage : string = "";

  constructor(private vendoreDetailsAPI : VendorePersonalDetailsApis, private crf : ChangeDetectorRef, private authfile : AthenticationServices){}

  ngOnInit(): void {
    this.vendorePersonalDetails();
  }

  vendorePersonalDetails() : void{
    this.lazyLoading = true;

    this.vendoreDetailsAPI.vendorePersonalDetails().subscribe({
      next : ((response : any) =>{
        this.lazyLoading = false;
        this.detailsss = response?.PersonalDetails;
        this.crf.detectChanges();
        // console.log("vendore Details :",this.detailsss);
      }),
      error : ((error) =>{
        this.lazyLoading = false;
        // console.log("error :",error);
        this.errorMessage = error;
      })
    })
  }

  logigLout() : void{
    this.authfile.vendoreLogout().subscribe({
      next : ((response) =>{
        console.log("response : ",response);
      }),
      error : ((error) => {
        console.log("error : ",error);
      })
    })
  }
}
