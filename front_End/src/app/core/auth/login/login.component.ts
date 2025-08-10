import { Component, ElementRef, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { LoginCredentials } from './login-credentials';

import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})

export class LoginComponent {
  adminEmail = '';
  adminPassword = '';
  keepSignedIn = false;
  adminTimeout: number = 20 * 60 * 1000;
  logoutTimeout: any;
  isLoggedIn: boolean = false;

  private Toast = Swal.mixin({
    toast: true,
    position: 'top-end',
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
    didOpen: (toast) => {
      toast.addEventListener('mouseenter', Swal.stopTimer)
      toast.addEventListener('mouseleave', Swal.resumeTimer)
    }
  })

  constructor(private authService: AuthService, private router: Router) {
    const savedPreference = localStorage.getItem('keepSignedIn');//admin's preference from cookie or local storage
    this.keepSignedIn = savedPreference === 'true';
  }

  toggleKeepSignedIn() {
    localStorage.setItem('keepSignedIn', this.keepSignedIn.toString());
    console.log(this.keepSignedIn);
  }

  onLoginSubmit(): void {

    const loginCredentials: LoginCredentials = {
      Email: this.adminEmail,
      Password: this.adminPassword
    }

    this.authService.logIn(loginCredentials).subscribe((result) => {
      console.log(result);

      if (!result.success) {
        this.Toast.fire({
          icon: 'error',
          title: result.errorMessage,
        })
      } else {
        this.isLoggedIn = true;
        this.authService.updateLastActivityTimestamp();
        this.startUserTimeout();

        this.Toast.fire({
          icon: 'success',
          title: result.successMessage,
        })
        this.router.navigate(['/']); // Redirect to the home page on successful login
      }

    });

    if (this.isLoggedIn) {
      this.router.navigate(['/']); // Redirect to the home page on successful login

    }
  }

  startUserTimeout() {
    clearTimeout(this.logoutTimeout);
    this.authService.updateLastActivityTimestamp();
    this.logoutTimeout = setTimeout(() => {
      this.authService.logOut();
      clearTimeout(this.logoutTimeout);
      this.isLoggedIn = false;
    }, this.adminTimeout);
  }


}