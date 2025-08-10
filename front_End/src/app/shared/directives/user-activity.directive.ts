import { Directive, ElementRef, HostListener } from '@angular/core';
import { UserActivityService } from '../services/user-activity.service';
import { AuthService } from 'src/app/core/services/auth.service';

@Directive({
  selector: '[appUserActivity]'
})
export class UserActivityDirective {
  constructor(private elementRef: ElementRef, private activityService: UserActivityService, private authService: AuthService) { }

  @HostListener('document:mousemove', ['$event'])
  @HostListener('document:click', ['$event'])
  @HostListener('document:keydown', ['$event'])
  onActivity(event: any) {
    this.activityService.userActivity.next();
    this.authService.updateLastActivityTimestamp();
  }

}
