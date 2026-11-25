import { Component } from '@angular/core';
import { AthenticationServices } from '../../services/athentication.services';

@Component({
  selector: 'app-user-navbar',
  standalone: false,
  styleUrl: './user-navbar.css',
  templateUrl: './user-navbar.html',
})
export class UserNavbar {  

  isMenuOpen : boolean = true;
  constructor(private authservice : AthenticationServices){}

  toggleMenu():void{
    this.isMenuOpen = !this.isMenuOpen;
    }

  closeMenu():void{
    this.isMenuOpen = false
  }

}
