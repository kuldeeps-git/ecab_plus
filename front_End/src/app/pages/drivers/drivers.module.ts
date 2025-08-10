import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


import { ListComponent } from './list/list.component';
import { DriversComponent } from './drivers.component';
import { RunningRequestComponent } from './running-request/running-request.component';
import { DriversRoutingModule } from './drivers-routing.module';
import { DataTablesModule } from 'angular-datatables';
import { CommonModule, UpperCasePipe } from '@angular/common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';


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
    FormsModule,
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
    NgbModule,

    DriversRoutingModule,
    DataTablesModule,
    CommonModule
  ],
  declarations: [
    DriversComponent,
    ListComponent,
    RunningRequestComponent
  ],
  providers: [
    // NewsService,
    UpperCasePipe
  ],
})
export class DriversModule { }
