import { Component } from '@angular/core';

@Component({
  selector: 'app-vendore-navbar',
  standalone: false,
  styleUrl: './vendore-navbar.css',
  templateUrl: './vendore-navbar.html',
})
export class VendoreNavbar {
  isMenuOpen = false;

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }
}
