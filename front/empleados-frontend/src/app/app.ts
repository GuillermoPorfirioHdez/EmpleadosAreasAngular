import { bootstrapApplication } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app.component';
import { routes } from './app.routes'; 

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes)  
  ]
});
