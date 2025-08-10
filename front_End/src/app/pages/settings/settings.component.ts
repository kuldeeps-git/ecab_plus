import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'ngx-settings',
  template:`<p>Hi</p><router-outlet></router-outlet>`,
  styleUrls: ['./settings.component.scss']
})
export class SettingsComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
