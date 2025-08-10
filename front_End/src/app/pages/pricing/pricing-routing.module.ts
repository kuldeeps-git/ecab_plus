import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CityComponent } from './city/city.component';
import { PricingComponent } from './pricing.component';
import { CountryComponent } from './country/country.component';
import { VehicleTypeComponent } from './vehicle-type/vehicle-type.component';
import { VehiclePricingComponent } from './vehicle-pricing/vehicle-pricing.component';


const routes: Routes = [{
  path: '',
  component: PricingComponent,
  children: [
    {
      path: 'city',
      component: CityComponent,
    },
    {
      path: 'country',
      component: CountryComponent,
    },
    {
      path:'vehicle-type',
      component: VehicleTypeComponent,
    },
    {
      path:'vehicle-pricing',
      component: VehiclePricingComponent,
    }
  ],
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PricingRoutingModule { }

export const routedComponents = [
  PricingComponent,
  CityComponent,
  CountryComponent,
  VehicleTypeComponent,
  VehiclePricingComponent
];
