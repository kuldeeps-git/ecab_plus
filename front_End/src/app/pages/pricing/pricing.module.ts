import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';



import { PricingComponent } from './pricing.component';
import { PricingRoutingModule } from './pricing-routing.module';
import { CityComponent } from './city/city.component';
import { CountryComponent } from './country/country.component';
import { VehicleTypeComponent } from './vehicle-type/vehicle-type.component';
import { VehiclePricingComponent } from './vehicle-pricing/vehicle-pricing.component';
import { CommonModule, UpperCasePipe } from '@angular/common';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { CountryService } from '../../shared/services/country.service';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { DataTablesModule } from 'angular-datatables';
import { SharedModule } from 'src/app/shared/shared.module';
import { NouisliderModule } from 'ng2-nouislider';

// import { ThemeModule } from '../../@theme/theme.module';
// import { LayoutRoutingModule } from './layout-routing.module';
// import { LayoutComponent } from './layout.component';
// import { Tab1Component, Tab2Component, TabsComponent } from './tabs/tabs.component';
// import { StepperComponent } from './stepper/stepper.component';
// import { InfiniteListComponent } from './infinite-list/infinite-list.component';
// import { NewsPostComponent } from './infinite-list/news-post/news-post.component';
// import { NewsPostPlaceholderComponent } from './infinite-list/news-post-placeholder/news-post-placeholder.component';
// import { AccordionComponent } from './accordion/accordion.component';
// import { NewsService } from './news.service';

@NgModule({
  imports: [
    // FormsModule,
    ReactiveFormsModule,
    // ThemeModule,
    // NbTabsetModule,
    // NbRouteTabsetModule,
    // NbStepperModule,
    // NbCardModule,
    // NbButtonModule,
    // NbListModule,
    // NbAccordionModule,
    // NbUserModule,
    // NgbModule,
    DataTablesModule,
    PricingRoutingModule,
    NouisliderModule,
    FormsModule,
    NgbModule,
    CommonModule,
    CarouselModule,
    SharedModule,
    SweetAlert2Module.forRoot()
  ],
  declarations: [
    PricingComponent,
    CityComponent,
    CountryComponent,
    VehicleTypeComponent,
    VehiclePricingComponent
  ],
  providers: [
    // NewsService,
    CountryService,
    UpperCasePipe
  ],
})
export class PricingModule { }
