import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, NavigationEnd, NavigationStart, RouteConfigLoadStart, RouteConfigLoadEnd } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { AuthService } from './core/services/auth.service';
import { UserActivityService } from './shared/services/user-activity.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'demo1';

  showSidebar: boolean = true;
  showNavbar: boolean = true;
  showFooter: boolean = true;
  showSettings: boolean = true;
  showForms: boolean = true;
  isLoading: boolean;

  constructor(private router: Router, translate: TranslateService, private authService: AuthService, private userActivityService: UserActivityService) {

    this.activitySubscription = this.userActivityService.userActivity.subscribe(() => {
      console.log("Activity Occured ");
    });


    setInterval(() => {
      const lastActivityTimestamp = this.authService.getLastActivityTimestamp();
      const currentTime = new Date().getTime();
      const inactivityTime = currentTime - lastActivityTimestamp;
      const inactivityMinutes = Math.floor(inactivityTime / (60 * 1000)); // Convert to minutes
      const inactivitySeconds = Math.floor((inactivityTime % (60 * 1000)) / 1000); // Convert to seconds
      const inactivityThreshold = 20 * 60 * 1000
      console.log(`Inactivity time: ${inactivityMinutes} minutes and ${inactivitySeconds} seconds`);
      if (inactivityTime >= inactivityThreshold) {
        this.authService.logOut()
        this.router.navigate(['/auth/login']);
      }
    }, 10000); //checks every 10 seconds

    // Removing Sidebar, Navbar, Footer for Documentation, Error and Auth pages
    router.events.forEach((event) => {
      if (event instanceof NavigationStart) {
        if (event.url === '/rtl') {
          translate.use('ar');
          document.querySelector('body').classList.add('rtl');
        } else {
          translate.use('en');
          document.querySelector('body').classList.remove('rtl');
        }
        if ((event['url'] == '/user-pages/login') || (event['url'] == '/auth/login') || (event['url'] == '/user-pages/login-2') || (event['url'] == '/user-pages/register') || (event['url'] == '/user-pages/register-2') || (event['url'] == '/user-pages/lock-screen') || (event['url'] == '/error-pages/404') || (event['url'] == '/error-pages/500')) {
          this.showSidebar = false;
          this.showNavbar = false;
          this.showFooter = false;
          this.showSettings = false;

          document.querySelector('.main-panel').classList.add('w-100');
          document.querySelector('.page-body-wrapper').classList.add('full-page-wrapper');
          if ((event['url'] == '/user-pages/login-2') || (event['url'] == '/user-pages/register-2') || (event['url'] == '/auth/login')) {
            document.querySelector('.content-wrapper').classList.add('auth', 'auth-img-bg',);
          } else if (event['url'] == '/user-pages/lock-screen') {
            document.querySelector('.content-wrapper').classList.add('auth', 'lock-full-bg');
          } else {
            document.querySelector('.content-wrapper').classList.remove('auth', 'auth-img-bg',);
            document.querySelector('.content-wrapper').classList.remove('auth', 'lock-full-bg');
          }
          if ((event['url'] == '/error-pages/404') || (event['url'] == '/error-pages/500')) {
            document.querySelector('.content-wrapper').classList.add('p-0');
          }
        } else {
          this.showSidebar = true;
          this.showNavbar = true;
          this.showFooter = true;
          this.showSettings = true;

          document.querySelector('.main-panel').classList.remove('w-100');
          document.querySelector('.page-body-wrapper').classList.remove('full-page-wrapper');
          document.querySelector('.content-wrapper').classList.remove('auth', 'auth-img-bg');
          document.querySelector('.content-wrapper').classList.remove('p-0');
        }
      }
    });

    // Spinner for lazyload modules
    router.events.forEach((event) => {
      if (event instanceof RouteConfigLoadStart) {
        this.isLoading = true;
      } else if (event instanceof RouteConfigLoadEnd) {
        this.isLoading = false;
      }
    });
  }


  private activitySubscription: Subscription;
  ngOnInit() {




    // Scroll to top after route change
    this.router.events.subscribe((evt) => {
      if (!(evt instanceof NavigationEnd)) {
        return;
      }
      window.scrollTo(0, 0);
    });
  }

  ngOnDestroy() {
    this.activitySubscription.unsubscribe();
  }


}





