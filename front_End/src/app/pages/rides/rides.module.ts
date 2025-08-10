import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';



import { RidesComponent } from './rides.component';
import { CreateRideComponent } from './create-ride/create-ride.component';
import { ConfirmedRidesComponent } from './confirmed-rides/confirmed-rides.component';
import { RideHistoryComponent } from './ride-history/ride-history.component';
import { RidesRoutingModule } from './rides-routing.module';


@NgModule({
  imports: [
    RidesRoutingModule,
    // FormsModule,
    // ReactiveFormsModule,
    // ThemeModule,
    // NbTabsetModule,
    // NbRouteTabsetModule,
    // NbStepperModule,
    // NbCardModule,
    // NbButtonModule,
    // NbListModule,
    // NbAccordionModule,
    // NbUserModule,
  ],
  declarations: [
    RidesComponent,
    CreateRideComponent,
    ConfirmedRidesComponent,
    RideHistoryComponent
  ],
  providers: [
    // NewsService,
  ],
})
export class RidesModule { }
