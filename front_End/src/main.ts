import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { environment } from './environments/environment';

// import LogRocket from 'logrocket';
// LogRocket.init('68sywz/ecab',{
//   console: {
//     isEnabled: true,
//   },
// });


if (environment.production) {
  enableProdMode();
}

import 'zone.js'; //Added for lazy module error in firefox,safari in server.


platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));

