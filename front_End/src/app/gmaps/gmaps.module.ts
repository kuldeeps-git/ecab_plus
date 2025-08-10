import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GmapsRoutingModule } from './gmaps-routing.module';
import { GmapsComponent } from './gmaps.component';
import { RouterModule } from '@angular/router';
import { AgmCoreModule } from '@agm/core';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';


@NgModule({
  declarations: [GmapsComponent],
  imports: [
    CommonModule,
    GmapsRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    NgbModule,
    SweetAlert2Module.forRoot(),

  ]
})
export class GmapsModule { }
