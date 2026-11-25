import { Component, signal } from '@angular/core';
import { AthenticationServices } from './services/athentication.services';

@Component({
  selector: 'app-root',
  standalone: false,
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  constructor(private authService : AthenticationServices){}
  protected readonly title = signal('store-module-app');
}
