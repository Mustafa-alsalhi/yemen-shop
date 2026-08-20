import { ApplicationConfig } from '@angular/core';
<<<<<<< HEAD
import { provideRouter } from '@angular/router';
=======
import { provideRouter, withViewTransitions, withInMemoryScrolling } from '@angular/router';
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
<<<<<<< HEAD
    provideRouter(routes)
=======
    provideRouter(
      routes,
      withViewTransitions(),
      withInMemoryScrolling({
        scrollPositionRestoration: 'top',
        anchorScrolling: 'enabled'
      })
    )
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
  ],
};
