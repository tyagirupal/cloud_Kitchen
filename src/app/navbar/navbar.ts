import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  constructor(private router : Router) {}

  navigateToLogin() {
    console.log("Navigating to login page");
    
    this.router.navigate(['/login']);
  }
}
