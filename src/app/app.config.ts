import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
// Import the HTTP provider for standalone/bootstrapped apps
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';

// Application-wide providers used by bootstrapApplication()
export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    // Register HttpClient providers so services that inject HttpClient work
    provideHttpClient()
  ]
};
