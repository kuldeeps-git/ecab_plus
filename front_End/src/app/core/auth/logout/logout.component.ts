import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-logout',
  templateUrl: './logout.component.html',
  styleUrls: ['./logout.component.scss']
})


export class LogoutComponent {
  constructor(private authService: AuthService, private router: Router) {
    this.authService.logOut();
    setTimeout(() => this.router.navigate(['/login']), 2000); // Redirect to the login page after 2 seconds
  }
}