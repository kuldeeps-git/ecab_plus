import { NgModule } from '@angular/core';
import { SvgPolygonDirective } from './directives/svg-polygon.directive';
import { FormsComponent } from './components/forms/forms.component';
import { SearchInputComponent } from './components/forms/searchInput/searchInput.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { PriceInputDirective } from './directives/priceInput.directive';
import { NouisliderModule } from 'ng2-nouislider';
import { UserActivityDirective } from './directives/user-activity.directive';



@NgModule({

  imports: [CommonModule, NouisliderModule, FormsModule, ReactiveFormsModule, NgbModule],
  declarations: [SvgPolygonDirective, SearchInputComponent, PriceInputDirective, UserActivityDirective],
  exports: [SvgPolygonDirective, SearchInputComponent, PriceInputDirective, UserActivityDirective],
})
export class SharedModule { }


