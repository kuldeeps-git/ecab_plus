import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { CookieService } from 'ngx-cookie-service';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { catchError } from 'rxjs/operators';
import Swal from 'sweetalert2';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private cookieService: CookieService, private authService: AuthService, private router: Router) { }

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const isAuthenticated = this.isCookiePresent("connect.sid");
    if (isAuthenticated) {
      request = request.clone({
        withCredentials: true
      });
    } else {
      this.router.navigate(['/auth/login']);
    }
    return next.handle(request)
  }

  isCookiePresent(cookieName: string): boolean {
    return this.cookieService.check(cookieName);
  }
}

