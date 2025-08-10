import { Injectable, HostListener } from '@angular/core';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserActivityService {

  userActivity = new Subject<void>();
}
