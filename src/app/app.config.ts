import { ApplicationConfig, provideBrowserGlobalErrorListeners, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { LucideAngularModule, Search, ListChecks, MapPin, Gift, Truck, Users, TrendingDown, ShoppingCart, Instagram, Twitter } from 'lucide-angular';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    importProvidersFrom(LucideAngularModule.pick({ Search, ListChecks, MapPin, Gift, Truck, Users, TrendingDown, ShoppingCart, Instagram, Twitter }))
  ]
};
