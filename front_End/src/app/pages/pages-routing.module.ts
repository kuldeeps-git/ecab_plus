import { RouterModule, Routes } from '@angular/router';

import { NgModule } from '@angular/core';

import { PagesComponent } from './pages.component';
import { AuthGuard } from '../core/guards/auth.guard';




const routes: Routes = [

  {
    path: '',
    component: PagesComponent,
    children: [
      
      {
        path: 'users',
        canActivate: [AuthGuard],
        loadChildren: () => import('./users/users.module')
          .then(m => m.UsersModule),
      },
      {
        path: 'rides',
        canActivate: [AuthGuard],

        loadChildren: () => import('./rides/rides.module')
          .then(m => m.RidesModule),
      },
      {
        path: 'drivers',
        canActivate: [AuthGuard],

        loadChildren: () => import('./drivers/drivers.module')
          .then(m => m.DriversModule),
      },
      {
        path: 'pricing',
        canActivate: [AuthGuard],

        loadChildren: () => import('./pricing/pricing.module')
          .then(m => m.PricingModule),
      },
      {
        path: 'settings',
        canActivate: [AuthGuard],

        loadChildren: () => import('./settings/settings.module')
          .then(m => m.SettingsModule),
      }
      , {
        path: '',
        redirectTo: 'users',
        pathMatch: 'full',
      }
      ,

      // {
      //   path: '**',
      //   component: NotFoundComponent,
      // },

    ],

  }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PagesRoutingModule {
}
