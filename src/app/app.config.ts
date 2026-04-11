import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import {MessageService,ConfirmationService} from "primeng/api";
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura'; 
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),provideAnimationsAsync(),
    MessageService,
    ConfirmationService,
     providePrimeNG({ theme: { preset: Aura } }),
  ]
};  
