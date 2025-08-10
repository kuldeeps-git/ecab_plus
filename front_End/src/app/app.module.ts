import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { AppRoutingModule } from './app-routing.module';
import { HttpClientModule, HttpClient, HTTP_INTERCEPTORS } from '@angular/common/http';
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { CookieService } from 'ngx-cookie-service';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ChartsModule } from 'ng2-charts';

import { AppComponent } from './app.component';
import { NavbarComponent } from './shared/navbar/navbar.component';
import { SidebarComponent } from './shared/sidebar/sidebar.component';
import { SettingsPanelComponent } from './shared/settings-panel/settings-panel.component';
import { FooterComponent } from './shared/footer/footer.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { ToastrModule } from 'ngx-toastr';
import { TodoComponent } from './apps/todo-list/todo/todo.component';
import { TodoRtlComponent } from './apps/todo-list/todo-rtl/todo-rtl.component';
import { SpinnerComponent } from './shared/spinner/spinner.component';
import { ContentAnimateDirective } from './shared/directives/content-animate.directive';
import { TodoListComponent } from './apps/todo-list/todo-list.component';
import { RtlComponent } from './rtl/rtl.component';
import { PagesModule } from './pages/pages.module';
import { CountryService } from './shared/services/country.service';
import { GmapsComponent } from './gmaps/gmaps.component';
import { environment } from 'src/environments/environment.prod';
import { FormsComponent } from './shared/components/forms/forms.component';
import { SharedModule } from './shared/shared.module';
import { DROPZONE_CONFIG, DropzoneComponent, DropzoneConfigInterface, DropzoneModule } from 'ngx-dropzone-wrapper';
import { SearchInputComponent } from './shared/components/forms/searchInput/searchInput.component';
import { AuthInterceptor } from './core/interceptor/auth.interceptor';

// AoT requires an exported function for factories
export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/');
}
const DEFAULT_DROPZONE_CONFIG: DropzoneConfigInterface = {
  // Change this to your upload POST address:
  url: 'https://httpbin.org/post',
  maxFilesize: 2,
  uploadMultiple: false,
  acceptedFiles: 'image/jpeg,image/jpg,image/png'
};

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    SidebarComponent,
    FormsComponent,
    SettingsPanelComponent,
    FooterComponent,
    DashboardComponent,
    TodoListComponent,
    TodoRtlComponent,
    TodoComponent,
    SpinnerComponent,
    ContentAnimateDirective,
    RtlComponent,

  ],
  imports: [

    DropzoneModule,
    SharedModule,
    BrowserModule,
    PagesModule,
    AppRoutingModule,
    HttpClientModule,
    NgbModule,
    BrowserAnimationsModule,
    FormsModule,
    ReactiveFormsModule,
    ToastrModule.forRoot(),
    ChartsModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    })
    // LoggerModule.forRoot({
    //   level: NgxLoggerLevel.DEBUG,
    //   serverLoggingUrl: '/api/logs',
    //   serverLogLevel: NgxLoggerLevel.ERROR
    // }),
  ],
  providers: [
    {
      provide: DROPZONE_CONFIG,
      useValue: DEFAULT_DROPZONE_CONFIG
    }, CountryService,
    CookieService,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor, // Use the created interceptor
      multi: true,
    },
  ],
  entryComponents: [DropzoneComponent],
  // providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
