
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DriversComponent } from './drivers.component';
import { ListComponent } from './list/list.component';
import { RunningRequestComponent } from './running-request/running-request.component';

const routes: Routes = [{
  path: '',
  component: DriversComponent,
  children: [
    {
      path: 'list',
      component: ListComponent,
    },
    {
      path: 'running-request',
      component: RunningRequestComponent
    },
  ],
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DriversRoutingModule { }

export const routedComponents = [
  DriversComponent,
  ListComponent,
  RunningRequestComponent,
];
