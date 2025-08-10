import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LoginCredentials } from '../auth/login/login-credentials';
import { Observable } from 'rxjs';
import { map } from 'rxjs/internal/operators/map';
import { getServerBaseUrl } from 'src/app/config';
import { CookieService } from 'ngx-cookie-service';
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private lastActivityTimestamp: number = new Date().getTime();

  updateLastActivityTimestamp() {
    this.lastActivityTimestamp = new Date().getTime();
  }

  getLastActivityTimestamp() {
    return this.lastActivityTimestamp;
  }

  constructor(private http: HttpClient, private cookieService: CookieService) { }
  apiBaseUrl: string = getServerBaseUrl()

  isAuthenticated(): Observable<boolean> {

    const apiUrl = this.apiBaseUrl + '/check-auth';
    return this.http.get<boolean>(apiUrl, { withCredentials: true }).pipe(
      map(response => response as boolean)
    );
  }

  logIn(loginCredentials: LoginCredentials): Observable<any> {
    const apiUrl = this.apiBaseUrl + '/login';
    return this.http.post<any>(apiUrl, loginCredentials, { withCredentials: true });
  }

  logOut(): Observable<any> {
    const apiUrl = this.apiBaseUrl + '/logout';
    return this.http.post<any>(apiUrl, {}, { withCredentials: true });
  }



  /***
   * For Cookie BAsed Apprtoach
   */
  // cookieOptions: any = {
  //   domain: 'localhost',
  //   secure: false, // Set to true if using HTTPS on localhost
  //   httpOnly: false,
  //   sameSite: 'strict',

  // };

  // async isAuthenticated(): Promise<boolean> {
  //   const authToken = this.cookieService.get('authToken');
  //   return authToken !== '';
  // }


  // logIn(loginCredentials: LoginCredentials): Observable<any> {
  //   const apiUrl = this.apiBaseUrl + '/login'
  //   return this.http.post<any>(apiUrl, loginCredentials, { withCredentials: true })
  //     .pipe(
  //       map((response) => {
  //         if (response.success) {
  //           this.cookieService.set('authToken', response.token, this.cookieOptions);
  //         }
  //         return response; // Pass along the response from the server
  //       })
  //     );
  // }

  // logOut(): void {
  //   this.cookieService.delete('authToken');
  // }

}
