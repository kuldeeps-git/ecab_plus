import { NgModule } from '@angular/core';
import { Routes, RouterModule, ExtraOptions } from '@angular/router';

import { SpinnerComponent } from './shared/spinner/spinner.component';
import { RtlComponent } from './rtl/rtl.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AuthGuard } from './core/guards/auth.guard';



const routes: Routes = [

  {
    path: 'dashboard',
    component: DashboardComponent,
  },
  {
    path: 'gmaps',
    canActivate: [AuthGuard],
    loadChildren: () => import('./gmaps/gmaps.module')
      .then(m => m.GmapsModule),
  },

  {
    path: 'pages',
    loadChildren: () => import('./pages/pages.module')
      .then(m => m.PagesModule),
  },
  {
    path: 'auth',
    loadChildren: () => import('./core/auth/auth.module')
      .then(m => m.AuthModule),
  },
  // {
  //   path: '',
  //   redirectTo: '/rtl',
  //   pathMatch: 'full'
  // },

  {
    path: 'rtl',
    component: RtlComponent
  },
  {
    path: 'basic-ui',
    loadChildren: () => import('./basic-ui/basic-ui.module').then(m => m.BasicUiModule)
  },
  {
    path: 'advanced-ui',
    loadChildren: () => import('./advanced-ui/advanced-ui.module').then(m => m.AdvancedUiModule)
  },
  {
    path: 'charts',
    loadChildren: () => import('./charts/charts.module').then(m => m.ChartsDemoModule)
  },
  {
    path: 'forms',
    loadChildren: () => import('./forms/form.module').then(m => m.FormModule)
  },
  {
    path: 'editors',
    loadChildren: () => import('./editors/editors.module').then(m => m.EditorsModule)
  },
  {
    path: 'tables',
    loadChildren: () => import('./tables/tables.module').then(m => m.TablesModule)
  },
  {
    path: 'icons',
    loadChildren: () => import('./icons/icons.module').then(m => m.IconsModule)
  },
  {
    path: 'maps',
    loadChildren: () => import('./maps/maps.module').then(m => m.MapsModule)
  },
  {
    path: 'general-pages',
    loadChildren: () => import('./general-pages/general-pages.module').then(m => m.GeneralPagesModule)
  },
  {
    path: 'ecommerce',
    loadChildren: () => import('./ecommerce/ecommerce.module').then(m => m.EcommerceModule)
  },
  {
    path: 'apps',
    loadChildren: () => import('./apps/apps.module').then(m => m.AppsModule)
  },
  {
    path: 'user-pages',
    loadChildren: () => import('./user-pages/user-pages.module').then(m => m.UserPagesModule)
  },
  {
    path: 'error-pages',
    loadChildren: () => import('./error-pages/error-pages.module').then(m => m.ErrorPagesModule)
  },
  // { path: '', redirectTo: 'dashboard', pathMatch: 'full', canActivate: [AuthGuard] },

  // { path: '**', redirectTo: 'error-pages' },
];

// const config: ExtraOptions = {
//   useHash: false,
// };

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
